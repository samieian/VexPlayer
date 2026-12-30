using System;
using System.IO;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Windows.Forms;
using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Reflection;
using System.Text;
class Window:Form{
 [DllImport("user32.dll")]static extern bool SetProcessDpiAwarenessContext(IntPtr v);
 [DllImport("dwmapi.dll")]static extern int DwmSetWindowAttribute(IntPtr h,int a,ref int v,int len);
 [DllImport("shell32.dll")]static extern int SetCurrentProcessExplicitAppUserModelID([MarshalAs(UnmanagedType.LPWStr)]string id);
 public static bool test,testBlack;
 static string root,page;
 static int exit=0;
 Engine engine=new Engine();
 Timer pulse=new Timer(){Interval=33};
 string caption="Local music", currentTheme="dark";
 Color tone(Color dark,Color purple,Color light,Color black){return currentTheme=="black"?black:currentTheme=="arctic"?light:currentTheme=="purple"?purple:dark;}
 Color fore { get {return tone(Color.FromArgb(230,226,240),Color.FromArgb(247,220,252),Color.FromArgb(24,42,66),Color.FromArgb(245,245,245));} }
 Color muted {get{return tone(Color.FromArgb(168,155,192),Color.FromArgb(205,167,220),Color.FromArgb(75,101,135),Color.FromArgb(166,166,166));}}
 Color accent {get{return tone(Color.FromArgb(194,157,255),Color.FromArgb(241,171,243),Color.FromArgb(25,101,173),Color.FromArgb(237,237,237));}}
 void ApplyTheme(string name){
  if(name!="dark"&&name!="purple"&&name!="arctic"&&name!="black")return;
  DismissTip();currentTheme=name;BackColor=tone(Color.FromArgb(14,13,19),Color.FromArgb(19,11,33),Color.FromArgb(247,250,255),Color.Black);Invalidate();
 }
 int hot=-1,frames,top,edge,slot,elapsed;bool failed,playing;
 float scale,phase;
 float[] alpha=new float[5];
 Image brand;
 Font brandFont,captionFont;
 string[] actions={"Keep on top","Minimize","Maximize","Close","VexPlayer menu"};
 VexBubble bubble; Timer tipTimer=new Timer(){Interval=430};
 Color surface {get{return tone(Color.FromArgb(42,38,53),Color.FromArgb(55,34,75),Color.FromArgb(229,239,250),Color.FromArgb(32,32,32));}}
 void DismissTip(){tipTimer.Stop();if(bubble!=null){bubble.Close();bubble.Dispose();bubble=null;}}
 void ShowTip(){tipTimer.Stop();if(hot<0||Form.ActiveForm!=this||WindowState==FormWindowState.Minimized)return;string label=hot==2&&WindowState==FormWindowState.Maximized?"Restore":hot==0&&TopMost?"Unpin window":actions[hot];bubble=new VexBubble(label,fore,surface,accent,scale);Rectangle r=ButtonBox(hot);Point p=PointToScreen(new Point(r.Left+r.Width/2,r.Bottom+S(6)));Rectangle screen=Screen.FromControl(this).WorkingArea;bubble.Location=new Point(Math.Max(screen.Left+4,Math.Min(screen.Right-bubble.Width-4,p.X-bubble.Width/2)),p.Y);bubble.Show(this);}
 Rectangle Bar{get{return new Rectangle(0,0,Width,top);}}
 int S(int px){return (int)Math.Round(px*scale);}
 Rectangle ButtonBox(int i){return i==4?new Rectangle(S(10),4,S(145),top-8):new Rectangle(Width-slot*(4-i)-S(7),S(5),slot,top-S(10));}
 int Hit(Point pt){for(int i=0;i<5;i++)if(ButtonBox(i).Contains(pt))return i;return -1;}
 void ToggleSize(){
  if(WindowState==FormWindowState.Maximized)WindowState=FormWindowState.Normal;
  else{MaximizedBounds=Screen.FromHandle(Handle).WorkingArea;WindowState=FormWindowState.Maximized;}
 }
 void MenuPopup(){
  var menu=new ContextMenuStrip(){ShowImageMargin=false,BackColor=surface,ForeColor=fore,Renderer=new VexMenuRenderer(surface,fore,accent),Font=new Font("Segoe UI",10f),Padding=new Padding(5)};
  menu.Items.Add("Import from VexPlayer 1.x",null,delegate{Legacy(true);});
  menu.Items.Add(TopMost?"Unpin window":"Keep on top",null,delegate{TopMost=!TopMost;});
  menu.Items.Add("About VexPlayer",null,delegate{ShowAbout();});
  foreach(ToolStripItem item in menu.Items)item.Padding=new Padding(12,8,12,8);menu.Closed+=delegate{menu.Dispose();};menu.Show(this,new Point(S(10),top));
 }
 void ShowAbout(){
  using(var f=new Form()){f.FormBorderStyle=FormBorderStyle.None;f.StartPosition=FormStartPosition.CenterParent;f.ShowInTaskbar=false;f.BackColor=surface;f.ForeColor=fore;f.AutoScaleMode=AutoScaleMode.None;f.ClientSize=new Size(S(370),S(320));
   var head=new Label(){Text="VexPlayer 2.6",Font=new Font("Segoe UI",20f*scale,FontStyle.Bold,GraphicsUnit.Pixel),ForeColor=accent,Location=new Point(S(24),S(23)),AutoSize=true};
   var detail=new Label(){Text="Windows x64  /  Keyboard shortcuts\n\nSpace      Play or pause\nF              Now playing\nCtrl + K    Search\nCtrl + O    Add music\nCtrl + E    Equalizer\nEsc           Back",Font=new Font("Segoe UI",14f*scale,FontStyle.Regular,GraphicsUnit.Pixel),Location=new Point(S(24),S(65)),Size=new Size(S(324),S(194)),ForeColor=fore};
   var done=new Button(){Text="Done",FlatStyle=FlatStyle.Flat,BackColor=accent,ForeColor=tone(Color.FromArgb(33,21,51),Color.FromArgb(48,17,58),Color.White,Color.FromArgb(16,16,16)),Size=new Size(S(104),S(39)),Location=new Point(S(242),S(260)),DialogResult=DialogResult.OK,Font=new Font("Segoe UI",13f*scale,FontStyle.Bold,GraphicsUnit.Pixel)};
   done.FlatAppearance.BorderSize=0;f.Controls.Add(head);f.Controls.Add(detail);f.Controls.Add(done);f.AcceptButton=done;f.CancelButton=done;f.ShowDialog(this);
  }
 }
 void Act(int id){DismissTip();
  if(id==0)TopMost=!TopMost;
  if(id==1)WindowState=FormWindowState.Minimized;
  if(id==2)ToggleSize();
  if(id==3)Close();
  if(id==4)MenuPopup();
 }
 protected override void OnMouseUp(MouseEventArgs e){base.OnMouseUp(e);if(e.Button==MouseButtons.Left&&Hit(e.Location)>=0&&pressed==Hit(e.Location))Act(pressed);pressed=-1;}
 int pressed=-1;
 protected override void OnMouseDown(MouseEventArgs e){base.OnMouseDown(e);pressed=Hit(e.Location);}
 void Hover(int i){if(hot==i)return;DismissTip();hot=i;if(i>=0)tipTimer.Start();}
 protected override void OnMouseMove(MouseEventArgs e){base.OnMouseMove(e);Hover(Hit(e.Location));}
 protected override void OnMouseLeave(EventArgs e){base.OnMouseLeave(e);Hover(-1);}
 protected override void WndProc(ref Message m){
  if(m.Msg==0x84&&top>0){
   var pt=PointToClient(new Point(unchecked((int)m.LParam.ToInt64())));
   bool normal=WindowState==FormWindowState.Normal;
   int x=!normal?0:pt.X<edge?-1:pt.X>=ClientSize.Width-edge?1:0;
   int y=!normal?0:pt.Y<edge?-1:pt.Y>=ClientSize.Height-edge?1:0;
   int hit=y<0?x<0?13:x>0?14:12:y>0?x<0?16:x>0?17:15:x<0?10:x>0?11:pt.Y<top&&Hit(pt)<0?2:1;
   m.Result=(IntPtr)hit;return;
  }
  if(m.Msg==0xA3&&(int)m.WParam==2){ToggleSize();return;}
  if(m.Msg==0x2E0){ApplyScale(((int)m.WParam&65535)/96f);var r=(Box)Marshal.PtrToStructure(m.LParam,typeof(Box));Bounds=Rectangle.FromLTRB(r.l,r.t,r.r,r.b);Fit();return;}
  base.WndProc(ref m);
 }
 [StructLayout(LayoutKind.Sequential)]struct Box{public int l,t,r,b;}
 void ApplyScale(float v){
  scale=v;top=S(43);edge=S(4);slot=S(43);
  if(brandFont!=null){brandFont.Dispose();captionFont.Dispose();}
  brandFont=new Font("Segoe UI",14f*v,FontStyle.Bold,GraphicsUnit.Pixel);captionFont=new Font("Segoe UI",12.5f*v,FontStyle.Regular,GraphicsUnit.Pixel);
  MinimumSize=new Size(Math.Min(S(840),Screen.FromControl(this).WorkingArea.Width),Math.Min(S(570),Screen.FromControl(this).WorkingArea.Height));Invalidate();
 }
 void Fit(){if(top>0&&engine!=null&&WindowState!=FormWindowState.Minimized)engine.Resize(ClientSize.Width,ClientSize.Height,top,edge);}
 protected override void OnResize(EventArgs e){base.OnResize(e);Fit();Invalidate();}
 protected override void OnPaint(PaintEventArgs e){
  if(top<=0)return;
  Graphics g=e.Graphics;g.SmoothingMode=SmoothingMode.AntiAlias;g.InterpolationMode=InterpolationMode.HighQualityBicubic;
  using(var bg=new LinearGradientBrush(Bar,tone(Color.FromArgb(22,20,30),Color.FromArgb(39,23,55),Color.FromArgb(233,239,247),Color.FromArgb(11,11,11)),tone(Color.FromArgb(15,14,20),Color.FromArgb(26,16,42),Color.FromArgb(247,250,255),Color.Black),0f))g.FillRectangle(bg,Bar);
  using(var p=new Pen(tone(Color.FromArgb(40,38,53),Color.FromArgb(66,39,86),Color.FromArgb(203,216,232),Color.FromArgb(36,36,36))))g.DrawLine(p,0,top-1,Width,top-1);
  g.DrawImage(brand,new Rectangle(S(16),S(9),S(25),S(25)));
  var flags=TextFormatFlags.NoPadding|TextFormatFlags.NoPrefix|TextFormatFlags.VerticalCenter|TextFormatFlags.SingleLine|TextFormatFlags.EndEllipsis;
  TextRenderer.DrawText(g,"VexPlayer",brandFont,new Rectangle(S(49),0,S(83),top),fore,flags);
  using(var p=new Pen(muted,1.25f*scale))g.DrawLines(p,new Point[]{new Point(S(126),S(20)),new Point(S(130),S(24)),new Point(S(134),S(20))});
  int w=Math.Min(Math.Max(10,Width-S(460)),TextRenderer.MeasureText(caption,captionFont).Width+S(3));
  int left=(Width-w)/2+S(9);
  using(var b=new SolidBrush(playing?accent:muted)){
   for(int i=0;i<5;i++){int h=S(playing?(int)(4+11*Math.Abs(Math.Sin(phase+i*1.1))):i==2?13:i%2==1?8:4);g.FillRectangle(b,left-S(28-i*4),(top-h)/2,S(2),h);}
  }
  TextRenderer.DrawText(g,caption,captionFont,new Rectangle(left,0,w,top),fore,flags|TextFormatFlags.HorizontalCenter);
  for(int i=0;i<4;i++){
   Rectangle r=ButtonBox(i);float f=alpha[i];
   if(f>.02f||i==0&&TopMost){r.Inflate(-S(2),0);using(var b=new SolidBrush(Color.FromArgb(i==0&&TopMost?65:(int)(f*(i==3?223:28)),i==3?Color.Crimson:i==0?accent:fore)))using(var shape=new GraphicsPath()){
    int d=S(13);shape.AddArc(r.X,r.Y,d,d,180,90);shape.AddArc(r.Right-d,r.Y,d,d,270,90);shape.AddArc(r.Right-d,r.Bottom-d,d,d,0,90);shape.AddArc(r.X,r.Bottom-d,d,d,90,90);shape.CloseFigure();g.FillPath(b,shape);
   }}
   var saved=g.Save();g.TranslateTransform(r.X+r.Width/2,top/2);float k=scale*(1+.08f*f);g.ScaleTransform(k,k);
   using(var p=new Pen(i==0&&TopMost?accent:i==3&&f>.55f?Color.White:fore,1.2f)){
    if(i==0){if(!TopMost)g.RotateTransform(35);g.DrawPolygon(p,new Point[]{new Point(-4,-6),new Point(4,-6),new Point(3,-4),new Point(3,-1),new Point(5,2),new Point(-5,2),new Point(-3,-1),new Point(-3,-4)});g.DrawLine(p,0,2,0,7);}
    if(i==1)g.DrawLine(p,-5,0,5,0);
    if(i==2){if(WindowState==FormWindowState.Maximized){g.DrawRectangle(p,-5,-3,8,8);g.DrawLines(p,new Point[]{new Point(-3,-5),new Point(5,-5),new Point(5,3)});}else g.DrawRectangle(p,-5,-5,10,10);}
    if(i==3){g.DrawLine(p,-5,-5,5,5);g.DrawLine(p,-5,5,5,-5);}
   }g.Restore(saved);
  }
  if(engine.web==IntPtr.Zero)g.DrawImage(brand,(Width-S(70))/2,(Height-S(70))/2,S(70),S(70));
 }
 void Tick(object sender,EventArgs args){
  if(IsDisposed||failed)return;
  bool paint=false;
  if(++frames%6==0){
   string s=engine.Title();
   if(s.StartsWith("VP2|")){
    bool state=s.StartsWith("VP2|1|");string name=s.Substring(6);int split=name.IndexOf('|');if(split>=0){string theme=name.Substring(0,split);if(theme=="dark"||theme=="purple"||theme=="arctic"||theme=="black"){name=name.Substring(split+1);if(theme!=currentTheme){ApplyTheme(theme);paint=true;}}}
    if(playing!=state||caption!=name){playing=state;caption=name;Text=name+" - VexPlayer";paint=true;}
    if(test){if(testBlack&&(currentTheme!="black"||BackColor!=Color.Black)){Fail("Pure Black native palette failed");return;}File.WriteAllText(Path.Combine(root,"passed.log"),"Native WebView loaded: "+caption+"; theme: "+currentTheme+"; background: "+BackColor.ToArgb().ToString("X8"));Close();return;}
   }
   elapsed+=200;if(test&&elapsed>14000){Fail("Page test timeout");return;}
  }
  if(WindowState==FormWindowState.Minimized)return;
  if(playing){phase+=.19f;paint=true;}
  for(int i=0;i<4;i++){float d=(hot==i?1:0)-alpha[i];if(Math.Abs(d)>.01){alpha[i]+=d*.32f;paint=true;}}
  if(paint)Invalidate(Bar);
 }
 void Fail(string msg){
  if(failed)return;failed=true;exit=2;
  if(test)File.WriteAllText(Path.Combine(root,"error.log"),msg);
  else if(MessageBox.Show(this,"WebView2 could not open. Use the browser version instead?\n"+msg,"VexPlayer",MessageBoxButtons.YesNo)==DialogResult.Yes)Legacy(false);
  BeginInvoke(new Action(Close));
 }
 static void Legacy(bool export){
  foreach(string relative in new[]{@"Google\Chrome\Application\chrome.exe",@"Microsoft\Edge\Application\msedge.exe"})
  foreach(var folder in new[]{Environment.SpecialFolder.ProgramFiles,Environment.SpecialFolder.ProgramFilesX86,Environment.SpecialFolder.LocalApplicationData}){
   string exe=Path.Combine(Environment.GetFolderPath(folder),relative);
   if(!File.Exists(exe))continue;
   var old=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"VexPlayer");
   string url=new Uri(page).AbsoluteUri+(export?"#legacy":"");
   Process.Start(new ProcessStartInfo(exe,"--no-first-run --no-default-browser-check --user-data-dir=\""+Path.Combine(old,"Profile")+"\" --app=\""+url+"\""){UseShellExecute=false});return;
  }
  MessageBox.Show("Chrome or Edge is required to open the old library.");
 }
 Window(){
  tipTimer.Tick+=delegate{ShowTip();};Deactivate+=delegate{DismissTip();};Move+=delegate{DismissTip();};Text="VexPlayer";FormBorderStyle=FormBorderStyle.None;AutoScaleMode=AutoScaleMode.None;StartPosition=FormStartPosition.CenterScreen;
  DoubleBuffered=true;ResizeRedraw=true;BackColor=Color.FromArgb(14,13,19);
  Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
  using(var stream=Assembly.GetExecutingAssembly().GetManifestResourceStream("brand.png"))using(var image=Image.FromStream(stream))brand=new Bitmap(image);
  using(var g=CreateGraphics())ApplyScale(g.DpiX/96f);
  var work=Screen.FromControl(this).WorkingArea;
  Size=new Size(Math.Min(S(1330),work.Width-S(48)),Math.Min(S(875),work.Height-S(46)));Location=new Point(work.X+(work.Width-Width)/2,work.Y+(work.Height-Height)/2);
  if(test){ShowInTaskbar=false;Opacity=0;}
  Shown+=delegate{
   int v=2;try{DwmSetWindowAttribute(Handle,33,ref v,4);}catch{}
   engine.hwnd=Handle;engine.Ready=delegate{Fit();engine.Navigate(new Uri(page).AbsoluteUri+(testBlack?"#self-test-black":""));};engine.Error=Fail;
   pulse.Tick+=Tick;pulse.Start();
   try{engine.Start(Path.Combine(root,"WebData"));}catch(Exception e){Fail(e.Message);}
  };
  FormClosed+=delegate{DismissTip();tipTimer.Dispose();pulse.Stop();engine.Dispose();};
 }
 [STAThread]static int Main(string[] args){
  testBlack=args.Length==1&&args[0]=="--self-test-black";test=testBlack||(args.Length==1&&args[0]=="--self-test");
  try{
   try{SetProcessDpiAwarenessContext((IntPtr)(-4));SetCurrentProcessExplicitAppUserModelID("VexPlayer.Desktop");}catch{}
   Application.EnableVisualStyles();Application.SetCompatibleTextRenderingDefault(false);
   root=test?Path.GetFullPath(testBlack?"VexPlayer-Test-Black":"VexPlayer-Test"):Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"VexPlayer","Desktop");
   Directory.CreateDirectory(root);
   page=Path.Combine(root,"player.html");
   using(var stream=Assembly.GetExecutingAssembly().GetManifestResourceStream("player.html"))
   using(var outFile=new FileStream(page,FileMode.Create,FileAccess.Write,FileShare.Read))stream.CopyTo(outFile);
   Application.Run(new Window());return exit;
  }catch(Exception e){if(test)Console.WriteLine(e.Message);else MessageBox.Show(e.Message,"VexPlayer");return 1;}
 }
}




