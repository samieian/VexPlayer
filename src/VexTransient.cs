using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Windows.Forms;
class VexBubble:Form{
 string label;
 Color ink,background,border;
 Font textFont;
 protected override bool ShowWithoutActivation{get{return true;}}
 protected override CreateParams CreateParams{get{var p=base.CreateParams;p.ExStyle|=0x08000000|0x80|0x20;return p;}}
 static GraphicsPath Shape(Rectangle r,int d){var path=new GraphicsPath();path.AddArc(r.Left,r.Top,d,d,180,90);path.AddArc(r.Right-d,r.Top,d,d,270,90);path.AddArc(r.Right-d,r.Bottom-d,d,d,0,90);path.AddArc(r.Left,r.Bottom-d,d,d,90,90);path.CloseFigure();return path;}
 public VexBubble(string value,Color fg,Color bg,Color edge,float scale){
  label=value;ink=fg;background=bg;border=edge;textFont=new Font("Segoe UI",12*scale,FontStyle.Bold,GraphicsUnit.Pixel);
  FormBorderStyle=FormBorderStyle.None;ShowInTaskbar=false;StartPosition=FormStartPosition.Manual;DoubleBuffered=true;AutoScaleMode=AutoScaleMode.None;
  var size=TextRenderer.MeasureText(label,textFont);ClientSize=new Size(size.Width+(int)(22*scale),size.Height+(int)(14*scale));using(var shape=Shape(new Rectangle(0,0,Width,Height),(int)(16*scale)))Region=new Region(shape);
 }
 protected override void OnPaint(PaintEventArgs e){e.Graphics.SmoothingMode=SmoothingMode.AntiAlias;e.Graphics.Clear(background);using(var p=new Pen(border))using(var s=Shape(new Rectangle(0,0,Width-1,Height-1),15))e.Graphics.DrawPath(p,s);TextRenderer.DrawText(e.Graphics,label,textFont,ClientRectangle,ink,TextFormatFlags.HorizontalCenter|TextFormatFlags.VerticalCenter|TextFormatFlags.NoPrefix);}
 protected override void Dispose(bool disposing){if(disposing)textFont.Dispose();base.Dispose(disposing);}
}
class VexMenuRenderer:ToolStripProfessionalRenderer{
 Color bg,fg,accent;
 public VexMenuRenderer(Color surface,Color ink,Color color):base(){bg=surface;fg=ink;accent=color;RoundedEdges=false;}
 protected override void OnRenderToolStripBackground(ToolStripRenderEventArgs e){e.Graphics.Clear(bg);}
 protected override void OnRenderToolStripBorder(ToolStripRenderEventArgs e){using(var p=new Pen(Color.FromArgb(115,accent)))e.Graphics.DrawRectangle(p,0,0,e.ToolStrip.Width-1,e.ToolStrip.Height-1);}
 protected override void OnRenderMenuItemBackground(ToolStripItemRenderEventArgs e){if(!e.Item.Selected)return;var r=new Rectangle(4,2,e.Item.Width-8,e.Item.Height-4);if(r.Width<12||r.Height<12)return;e.Graphics.SmoothingMode=SmoothingMode.AntiAlias;using(var path=new GraphicsPath()){int d=12;path.AddArc(r.X,r.Y,d,d,180,90);path.AddArc(r.Right-d,r.Y,d,d,270,90);path.AddArc(r.Right-d,r.Bottom-d,d,d,0,90);path.AddArc(r.X,r.Bottom-d,d,d,90,90);path.CloseFigure();using(var b=new SolidBrush(Color.FromArgb(50,accent)))e.Graphics.FillPath(b,path);}}
 protected override void OnRenderItemText(ToolStripItemTextRenderEventArgs e){e.TextColor=fg;base.OnRenderItemText(e);}
}
