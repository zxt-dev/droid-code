package dev.zxt.droidcode;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import dalvik.system.DexClassLoader;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.io.PrintStream;
import java.lang.reflect.InvocationTargetException;
import java.lang.reflect.Method;

@CapacitorPlugin(name = "JavaRunner")
public class JavaRunnerPlugin extends Plugin {
  private File stubJar() throws IOException {
    File f = new File(getContext().getFilesDir(), "jstubs.jar");
    if (!f.exists() || f.length() == 0) {
      try (InputStream in = getContext().getAssets().open("jstubs.jar"); OutputStream out = new FileOutputStream(f)) {
        byte[] b = new byte[65536];
        int n;
        while ((n = in.read(b)) > 0) out.write(b, 0, n);
      }
    }
    return f;
  }

  @PluginMethod
  public void run(final PluginCall call) {
    final String code = call.getString("code", "");
    new Thread(() -> {
      JSObject res = new JSObject();
      try {
        File work = new File(getContext().getCacheDir(), "jrun");
        JavaBuilder.Result r = JavaBuilder.build(code, stubJar(), work);
        if (r.dex == null) {
          res.put("out", "");
          res.put("err", r.error);
          call.resolve(res);
          return;
        }
        r.dex.setReadOnly();
        DexClassLoader cl = new DexClassLoader(r.dex.getAbsolutePath(), null, null, getContext().getClassLoader());
        Class<?> c = cl.loadClass(r.mainClass);
        final Method m = c.getMethod("main", String[].class);
        ByteArrayOutputStream bo = new ByteArrayOutputStream();
        final PrintStream ps = new PrintStream(bo, true, "UTF-8");
        PrintStream so = System.out, se = System.err;
        InputStream si = System.in;
        System.setOut(ps);
        System.setErr(ps);
        System.setIn(new ByteArrayInputStream(new byte[0]));
        Thread t = new Thread(() -> {
          try {
            m.invoke(null, (Object) new String[0]);
          } catch (InvocationTargetException e) {
            e.getCause().printStackTrace(ps);
          } catch (Throwable e) {
            e.printStackTrace(ps);
          }
        });
        t.start();
        t.join(10000);
        boolean alive = t.isAlive();
        if (alive) t.interrupt();
        System.setOut(so);
        System.setErr(se);
        System.setIn(si);
        ps.flush();
        String out = bo.toString("UTF-8");
        if (alive) out += "\n(stopped after 10 seconds)";
        res.put("out", out);
        res.put("err", "");
      } catch (Throwable t) {
        res.put("out", "");
        res.put("err", t.toString());
      }
      call.resolve(res);
    }).start();
  }
}
