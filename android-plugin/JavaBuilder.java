package dev.zxt.droidcode;

import com.android.tools.r8.D8;
import com.android.tools.r8.D8Command;
import com.android.tools.r8.OutputMode;
import org.eclipse.jdt.core.compiler.CategorizedProblem;
import org.eclipse.jdt.core.compiler.CharOperation;
import org.eclipse.jdt.internal.compiler.ClassFile;
import org.eclipse.jdt.internal.compiler.Compiler;
import org.eclipse.jdt.internal.compiler.DefaultErrorHandlingPolicies;
import org.eclipse.jdt.internal.compiler.ICompilerRequestor;
import org.eclipse.jdt.internal.compiler.batch.CompilationUnit;
import org.eclipse.jdt.internal.compiler.classfmt.ClassFileReader;
import org.eclipse.jdt.internal.compiler.env.ICompilationUnit;
import org.eclipse.jdt.internal.compiler.env.INameEnvironment;
import org.eclipse.jdt.internal.compiler.env.NameEnvironmentAnswer;
import org.eclipse.jdt.internal.compiler.impl.CompilerOptions;
import org.eclipse.jdt.internal.compiler.problem.DefaultProblemFactory;

import java.io.File;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Enumeration;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import java.util.zip.ZipEntry;
import java.util.zip.ZipFile;

public class JavaBuilder {
  public static class Result {
    public String error = "";
    public File dex;
    public String mainClass = "Main";
  }

  static void rmrf(File f) {
    if (f.isDirectory()) {
      File[] a = f.listFiles();
      if (a != null) for (File x : a) rmrf(x);
    }
    f.delete();
  }

  static class Env implements INameEnvironment {
    final ZipFile zip;
    final Set<String> pkgs = new HashSet<>();

    Env(ZipFile z) {
      zip = z;
      Enumeration<? extends ZipEntry> en = z.entries();
      while (en.hasMoreElements()) {
        String n = en.nextElement().getName();
        int i = n.lastIndexOf('/');
        while (i > 0) {
          String p = n.substring(0, i);
          if (!pkgs.add(p)) break;
          i = p.lastIndexOf('/');
        }
      }
    }

    NameEnvironmentAnswer find(String name) {
      try {
        ZipEntry e = zip.getEntry(name + ".class");
        if (e == null) return null;
        try (InputStream in = zip.getInputStream(e)) {
          return new NameEnvironmentAnswer(ClassFileReader.read(in, name + ".class", true), null);
        }
      } catch (Exception ex) {
        return null;
      }
    }

    public NameEnvironmentAnswer findType(char[][] compoundTypeName) {
      return find(CharOperation.toString(compoundTypeName).replace('.', '/'));
    }

    public NameEnvironmentAnswer findType(char[] typeName, char[][] packageName) {
      String p = CharOperation.toString(packageName).replace('.', '/');
      return find(p.isEmpty() ? new String(typeName) : p + "/" + new String(typeName));
    }

    public boolean isPackage(char[][] parentPackageName, char[] packageName) {
      String p = (parentPackageName == null || parentPackageName.length == 0) ? "" : CharOperation.toString(parentPackageName).replace('.', '/') + "/";
      return pkgs.contains(p + new String(packageName));
    }

    public void cleanup() {}
  }

  public static Result build(String code, File stubJar, File work) throws Exception {
    Result r = new Result();
    rmrf(work);
    File cls = new File(work, "cls"), dex = new File(work, "dex");
    cls.mkdirs();
    dex.mkdirs();
    Matcher pk = Pattern.compile("(?m)^\\s*package\\s+([\\w.]+)\\s*;").matcher(code);
    String pkg = pk.find() ? pk.group(1) + "." : "";
    Matcher pub = Pattern.compile("(?m)^\\s*public\\s+(?:final\\s+|abstract\\s+|sealed\\s+)*(?:class|interface|enum|record)\\s+(\\w+)").matcher(code);
    String pubName = pub.find() ? pub.group(1) : null;
    Matcher mm = Pattern.compile("(?s)class\\s+(\\w+)[^{]*\\{.*?static\\s+void\\s+main\\s*\\(").matcher(code);
    String name = pubName != null ? pubName : (mm.find() ? mm.group(1) : "Main");
    r.mainClass = pkg + name;
    final String fileName = (pubName != null ? pubName : name) + ".java";

    Map<String, String> opts = new HashMap<>();
    opts.put(CompilerOptions.OPTION_Compliance, CompilerOptions.VERSION_17);
    opts.put(CompilerOptions.OPTION_Source, CompilerOptions.VERSION_17);
    opts.put(CompilerOptions.OPTION_TargetPlatform, CompilerOptions.VERSION_17);
    final List<ClassFile> out = new ArrayList<>();
    final StringBuilder err = new StringBuilder();
    ICompilerRequestor req = res -> {
      CategorizedProblem[] ps = res.getAllProblems();
      if (ps != null) {
        for (CategorizedProblem p : ps) {
          if (p.isError()) err.append(fileName).append(":").append(p.getSourceLineNumber()).append(": error: ").append(p.getMessage()).append("\n");
        }
      }
      if (!res.hasErrors() && res.getClassFiles() != null) {
        for (ClassFile cf : res.getClassFiles()) out.add(cf);
      }
    };
    try (ZipFile zip = new ZipFile(stubJar)) {
      Compiler c = new Compiler(new Env(zip), DefaultErrorHandlingPolicies.proceedWithAllProblems(), new CompilerOptions(opts), req, new DefaultProblemFactory(Locale.ENGLISH));
      c.compile(new ICompilationUnit[] {new CompilationUnit(code.toCharArray(), fileName, "UTF-8")});
    }
    if (err.length() > 0 || out.isEmpty()) {
      r.error = err.length() > 0 ? err.toString() : "Compilation failed";
      return r;
    }
    for (ClassFile cf : out) {
      File f = new File(cls, new String(cf.fileName()) + ".class");
      f.getParentFile().mkdirs();
      Files.write(f.toPath(), cf.getBytes());
    }
    List<Path> classes;
    try (Stream<Path> s = Files.walk(cls.toPath())) {
      classes = s.filter(p -> p.toString().endsWith(".class")).collect(Collectors.toList());
    }
    D8.run(D8Command.builder().addProgramFiles(classes).addLibraryFiles(stubJar.toPath()).setOutput(dex.toPath(), OutputMode.DexIndexed).setMinApiLevel(26).build());
    r.dex = new File(dex, "classes.dex");
    return r;
  }
}
