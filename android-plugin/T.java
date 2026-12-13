import dev.zxt.droidcode.JavaBuilder;
import java.io.File;

public class T {
  public static void main(String[] a) throws Exception {
    File stub = new File(a[0]);
    String ok = "import java.util.*;\npublic class Main { record P(String n,int s){} public static void main(String[] x){ var l=new ArrayList<P>(); l.add(new P(\"a\",3)); l.forEach(p->System.out.println(p.n()+\" \"+p.s()+\" \"+String.format(\"%05d\",42))); } }";
    JavaBuilder.Result r = JavaBuilder.build(ok, stub, new File("/tmp/jt/w1"));
    System.out.println("GOOD error=[" + r.error + "] dexBytes=" + (r.dex == null ? 0 : r.dex.length()) + " main=" + r.mainClass);
    JavaBuilder.Result b = JavaBuilder.build("public class Main { public static void main(String[] x){ int y = \"s\"; } }", stub, new File("/tmp/jt/w2"));
    System.out.println("BAD error=[" + b.error.replace("\n", " ").trim() + "]");
  }
}
