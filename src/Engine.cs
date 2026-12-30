using System;
using System.Runtime.InteropServices;
using System.Windows.Forms;
using System.Drawing;
using System.IO;
using System.Reflection;
using System.Diagnostics;
[assembly:AssemblyTitle("VexPlayer")]
[assembly:AssemblyProduct("VexPlayer")]
[assembly:AssemblyVersion("2.6.0.0")]
[ComVisible(true),Guid("4e8a3389-c9d8-4bd2-b6b5-124fee6cc14d"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
public interface EnvDone{[PreserveSig]int Invoke(int hr,IntPtr env);}
[ComVisible(true),Guid("6c4819f3-c9b7-4260-8127-c9f5bde7f68c"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
public interface CtlDone{[PreserveSig]int Invoke(int hr,IntPtr ctl);}
[ComVisible(true),ClassInterface(ClassInterfaceType.None)]
public class Engine:EnvDone,CtlDone{
 [DllImport("kernel32",CharSet=CharSet.Unicode)]static extern IntPtr LoadLibraryW(string p);
 [DllImport("kernel32",CharSet=CharSet.Ansi,ExactSpelling=true)]static extern IntPtr GetProcAddress(IntPtr m,string name);
 delegate int Create(IntPtr b,[MarshalAs(UnmanagedType.LPWStr)]string data,IntPtr opt,[MarshalAs(UnmanagedType.Interface)]EnvDone callback);
 delegate int Controller(IntPtr p,IntPtr h,[MarshalAs(UnmanagedType.Interface)]CtlDone callback);
 delegate int Get(IntPtr p,out IntPtr o);
 delegate int Show(IntPtr p,int v);
 delegate int Bounds(IntPtr p,Rect r);
 delegate int Nav(IntPtr p,[MarshalAs(UnmanagedType.LPWStr)]string url);
 delegate int CloseCtl(IntPtr p);
 [StructLayout(LayoutKind.Sequential)]struct Rect{public int x,y,r,b;}
 static T Fn<T>(IntPtr p,int n) where T:class{return (T)(object)Marshal.GetDelegateForFunctionPointer(Marshal.ReadIntPtr(Marshal.ReadIntPtr(p),n*IntPtr.Size),typeof(T));}
 public IntPtr ctl,web;
 public Action Ready; public Action<string> Error;
 public void Start(string root){
  string loader=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),@"Microsoft Office\root\Office16\WebView2Loader.dll");
  IntPtr m=LoadLibraryW(loader);
  if(m==IntPtr.Zero)throw new Exception("Loader missing");
  var create=(Create)Marshal.GetDelegateForFunctionPointer(GetProcAddress(m,"CreateCoreWebView2EnvironmentWithOptions"),typeof(Create));
  Marshal.ThrowExceptionForHR(create(IntPtr.Zero,root,IntPtr.Zero,this));
 }
 public IntPtr hwnd;
 int EnvDone.Invoke(int hr,IntPtr env){
  try{Marshal.ThrowExceptionForHR(hr);Marshal.ThrowExceptionForHR(Fn<Controller>(env,3)(env,hwnd,this));}catch(Exception e){Error(e.Message);}return 0;
 }
 int CtlDone.Invoke(int hr,IntPtr p){
  try{Marshal.ThrowExceptionForHR(hr);Marshal.AddRef(p);ctl=p;Marshal.ThrowExceptionForHR(Fn<Get>(p,25)(p,out web));Ready();}catch(Exception e){Error(e.Message);}return 0;
 }
 public void Resize(int w,int h,int top,int edge){
  if(ctl!=IntPtr.Zero&&w>50&&h>top)Fn<Bounds>(ctl,6)(ctl,new Rect{x=edge,y=top,r=w-edge,b=h-edge});
 }
 public void Navigate(string url){Fn<Show>(ctl,4)(ctl,1);Marshal.ThrowExceptionForHR(Fn<Nav>(web,5)(web,url));}
 public string Title(){
  if(web==IntPtr.Zero)return "";
  IntPtr s;Fn<Get>(web,48)(web,out s);if(s==IntPtr.Zero)return "";string t=Marshal.PtrToStringUni(s);Marshal.FreeCoTaskMem(s);return t;
 }
 public void Dispose(){if(ctl!=IntPtr.Zero){Fn<CloseCtl>(ctl,24)(ctl);Marshal.Release(web);Marshal.Release(ctl);ctl=web=IntPtr.Zero;}}
}




