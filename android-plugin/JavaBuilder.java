package dev.zxt.droidcode;

import com.android.tools.r8.D8;
import com.android.tools.r8.D8Command;
import com.android.tools.r8.OutputMode;
import org.eclipse.jdt.core.compiler.batch.BatchCompiler;

import java.io.File;
import java.io.PrintWriter;
import java.io.StringWriter;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import java.util.stream.Stream;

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

  public static Result build(String code, File stubJar, File work) throws Exception {
    Result r = new Result();
    rmrf(work);
    File src = new File(work, "src"), cls = new File(work, "cls"), dex = new File(work, "dex");
    src.mkdirs();
    cls.mkdirs();
    dex.mkdirs();
    Matcher pk = Pattern.compile("(?m)^\\s*package\\s+([\\w.]+)\\s*;").matcher(code);
    String pkg = pk.find() ? pk.group(1) + "." : "";
    Matcher pub = Pattern.compile("(?m)^\\s*public\\s+(?:final\\s+|abstract\\s+)*(?:class|interface|enum|record)\\s+(\\w+)").matcher(code);
    String pubName = pub.find() ? pub.group(1) : null;
    Matcher mm = Pattern.compile("(?s)class\\s+(\\w+)[^{]*\\{.*?static\\s+void\\s+main\\s*\\(").matcher(code);
    String name = pubName != null ? pubName : (mm.find() ? mm.group(1) : "Main");
    r.mainClass = pkg + name;
    File f = new File(src, (pubName != null ? pubName : name) + ".java");
    Files.write(f.toPath(), code.getBytes("UTF-8"));
    StringWriter sw = new StringWriter();
    PrintWriter pw = new PrintWriter(sw);
    boolean ok = BatchCompiler.compile(new String[] {"-17", "-nowarn", "-proc:none", "-bootclasspath", stubJar.getAbsolutePath(), "-d", cls.getAbsolutePath(), f.getAbsolutePath()}, pw, pw, null);
    pw.flush();
    if (!ok) {
      r.error = sw.toString().replace(src.getAbsolutePath() + "/", "");
      return r;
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
