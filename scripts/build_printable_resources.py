#!/usr/bin/env python3
"""Build the five approved static, printable NINZ PDFs.
Requires reportlab, pypdf and DejaVu fonts; set NINZ_FONT_DIR if needed.
"""
from pathlib import Path
import json, html, re, os
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, Color, white, black
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pypdf import PdfReader, PdfWriter
from pypdf.generic import NameObject
ROOT=Path(__file__).resolve().parents[1]
DATA=json.loads((ROOT/'content/free-resources-expansion.json').read_text())['resources']
E=html.escape
GOLD=HexColor('#765514');INK=HexColor('#1E1E1E');CREAM=HexColor('#F9F8F5');LINE=HexColor('#777777')
FONT_DIR=Path(os.environ.get('NINZ_FONT_DIR', '/usr/share/fonts/truetype/dejavu'))
for name,file in [('NinzSans','DejaVuSans.ttf'),('NinzBold','DejaVuSans-Bold.ttf'),('NinzSerif','DejaVuSerif-Bold.ttf')]:
 pdfmetrics.registerFont(TTFont(name,str(FONT_DIR/file)))
LIB=json.loads((ROOT/"assets/free-resources-data.js").read_text().split("=",1)[1].strip().rstrip(";"))
RELATED={r["resource_id"]:r for r in LIB["resources"]}

def paragraph(c,text,y,width=524,font='NinzSans',size=10.2,color=INK,x=44):
 style=ParagraphStyle('body',fontName=font,fontSize=size,leading=size*1.35,textColor=color)
 p=Paragraph(E(text),style);w,h=p.wrap(width,1000);p.drawOn(c,x,y-h);return y-h

def draw_field(c,id,label,x,y,w,h,digital,value='',label_visible=True):
 if label_visible:
  y=paragraph(c,label,y,width=w,font='NinzBold',size=9.1,x=x)-5
 if digital:
  c.acroForm.textfield(name=id,tooltip=label,x=x,y=y-h,width=w,height=h,fontName='Helvetica',fontSize=10 if w>150 else 9,
   textColor=INK,borderColor=LINE,fillColor=white,borderWidth=.65,borderStyle='solid',forceBorder=True,
   fieldFlags='multiline',maxlen=max(65,int(h*w/36)),value=value)
 else:
  c.setFillColor(white);c.setStrokeColor(LINE);c.setLineWidth(.65);c.rect(x,y-h,w,h,fill=1,stroke=1)
  if value:c.setFillColor(INK);c.setFont('NinzSans',9);c.drawString(x+5,y-15,value)
  c.setStrokeColor(HexColor('#d0d0d0'));c.setLineWidth(.3)
  for line_y in range(int(y-h+15),int(y-8),19):c.line(x+5,line_y,x+w-5,line_y)
 return y-h-10

def draw_block(c,b,bi,pi,y,digital):
 prefix=f'p{pi}_b{bi}';t=b['type']
 if t=='paragraph':return paragraph(c,b['text'],y)-10
 if t=='field':return draw_field(c,prefix,b['label'],44,y,524,b['height'],digital)
 if t=='checks':
  y=paragraph(c,b['title'],y,font='NinzBold',size=11,color=GOLD)-10
  for i,text in enumerate(b['items'],1):
   yy=y-12
   if digital:c.acroForm.checkbox(name=f'{prefix}_{i}',tooltip=text,x=45,y=yy,size=12,buttonStyle='check',borderColor=LINE,fillColor=white,textColor=INK,forceBorder=True)
   else:c.setStrokeColor(LINE);c.setFillColor(white);c.rect(45,yy,12,12,fill=1,stroke=1)
   y=paragraph(c,text,y,width=502,x=66)-11
  return y-5
 if t=='rows':
  y=paragraph(c,b['title'],y,font='NinzBold',size=11,color=GOLD)-8
  cols=len(b['columns']);gap=8;w=(524-gap*(cols-1))/cols
  label_bottom=[]
  for col,label in enumerate(b['columns']):label_bottom.append(paragraph(c,label,y,width=w,x=44+col*(w+gap),font='NinzBold',size=8.8))
  y=min(label_bottom)-6
  for row in range(b['count']):
   bottom=y
   for col,label in enumerate(b['columns']):
    val=''
    if b['title']=='Plan the week' and col==0:val=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'][row]
    bottom=draw_field(c,f'{prefix}_r{row+1}_c{col+1}',f"{b['title']}, row {row+1}: {label}",44+col*(w+gap),y,w,b['height'],digital,val,False)
   y=bottom
  return y-3
 if t=='calendar':
  w=524/7;h=60
  for col,day in enumerate(['Mon','Tue','Wed','Thu','Fri','Sat','Sun']):
   c.setFont('NinzBold',10);c.setFillColor(INK);c.drawCentredString(44+(col+.5)*w,y-12,day)
  y-=25
  for row in range(6):
   for col,day in enumerate(['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']):
    draw_field(c,f'{prefix}_r{row+1}_c{col+1}',f'Week {row+1} {day}: date and event',44+col*w,y,w-3,h,digital,label_visible=False)
   y-=h+6
  return y-12
 raise ValueError(t)

def pdf(r):
 digital=False
 edition='Digital' if digital else 'Print';target=ROOT/'assets/downloads'/f'{r["filename_stem"]}_{edition}_v1.0.pdf'
 c=canvas.Canvas(str(target),pagesize=(612,792),pageCompression=1,invariant=1)
 c.setTitle(r['title']+' | '+('Fillable Digital' if digital else 'Print-Friendly')+' Edition');c.setAuthor('NINZ');c.setSubject(r['description']);c.setKeywords('small business, NINZ, education, '+r['slug'])
 for pi,p in enumerate(r['pages'],1):
  c.setFillColor(CREAM if digital else white);c.rect(0,0,612,792,stroke=0,fill=1)
  if digital:
   c.setFillColor(INK);c.rect(0,749,612,43,stroke=0,fill=1);c.setFillColor(HexColor('#E7C96E'))
  else:c.setFillColor(INK)
  c.setFont('NinzBold',9);c.drawString(44,765,'NINZ FREE RESOURCES');c.drawRightString(568,765,'NINZ.me')
  c.setFillColor(GOLD);c.setFont('NinzBold',8);c.drawString(44,731,r['resource_id']+' | '+edition.upper()+' EDITION | VERSION 1.0')
  c.setFillColor(INK);c.setFont('NinzSans',8);c.drawString(44,747,r['title'])
  y=paragraph(c,p['title'],714,font='NinzSerif',size=21)-9
  y=paragraph(c,p['intro'],y,size=10.3)-17
  for bi,b in enumerate(p['blocks'],1):y=draw_block(c,b,bi,pi,y,digital)
  if y<78:raise ValueError(f'Content exceeds writing area: {r["slug"]} page {pi}, bottom={y}')
  c.setStrokeColor(LINE);c.setLineWidth(.5);c.line(44,63,568,63)
  c.setFillColor(INK);c.setFont('NinzSans',7.2);c.drawString(44,48,'General business education | October 2026 | '+('Fillable digital' if digital else 'Print-friendly'));c.drawRightString(568,48,f'Page {pi} / {len(r["pages"])+1}')
  c.setFont('NinzSans',6.8);c.drawString(44,35,'(c) 2026 NINZ. Personal or internal business use. Not for resale or rebranding.')
  c.showPage()
 c.save()
 # Add language and tab order; keep interactive widget appearances intact.
 reader=PdfReader(target);writer=PdfWriter();writer.clone_document_from_reader(reader)
 writer.root_object[NameObject('/Lang')]=__import__('pypdf').generic.TextStringObject('en-US')
 for p in writer.pages:p[NameObject('/Tabs')]=NameObject('/S')
 # Complete disclaimer and references are PDF attachment-free opening guidance,
 # appended as a final reference page to retain generous working space.
 # Add a compact final reference page; no product fields, same for both formats.
 import io
 buf=io.BytesIO();end=canvas.Canvas(buf,pagesize=(612,792),invariant=1)
 end.setFillColor(CREAM if digital else white);end.rect(0,0,612,792,fill=1,stroke=0)
 end.setFillColor(INK);end.setFont('NinzBold',10);end.drawString(44,749,'NINZ FREE RESOURCES | '+r['resource_id'])
 y=paragraph(end,'Use, save, and keep learning',717,font='NinzSerif',size=22)-18
 y=paragraph(end,r['title'],y,font='NinzBold',size=12)-15
 y=paragraph(end,r['how_to_use'],y)-16
 y=paragraph(end,'Printing and using this resource',y,font='NinzBold',size=11)-8
 y=paragraph(end,'Download and print the pages you need on US Letter paper. Use the open spaces for handwritten notes. These pages are not fillable forms. Repeat working pages for a new week, month, goal, or review. Keep completed pages with your business records and avoid recording sensitive information.',y)-16
 y=paragraph(end,'Educational use',y,font='NinzBold',size=11)-8
 y=paragraph(end,r['disclaimer'],y)-16
 y=paragraph(end,'Connected NINZ tools',y,font='NinzBold',size=11)-8
 for id in r['related_resource_ids']:
  other=RELATED[id];y=paragraph(end,other['title'],y,size=10)-3
  u='https://ninz.me/resources/'+other['slug']+'/'
  before=y;y=paragraph(end,u,y,size=8.2,color=GOLD)-8;end.linkURL(u,(44,y,568,before),relative=0)
 y=paragraph(end,'Learning Center: https://ninz.me/learning-center.html',y,size=9)-9
 end.linkURL('https://ninz.me/learning-center.html',(44,y,568,y+15),relative=0)
 if r['resource_id']=='RES-013':
  y=paragraph(end,'AI Visibility Assessment: https://ninz.me/solutions.html#ai-visibility-assessment',y,size=9)-9
  end.linkURL('https://ninz.me/solutions.html#ai-visibility-assessment',(44,y,568,y+15),relative=0)
 for s in r['sources']:
  y=paragraph(end,s['title']+' (checked October 4, 2026)',y,size=9)-3
  before=y;y=paragraph(end,s['url'],y,size=8,color=GOLD)-9;end.linkURL(s['url'],(44,y,568,before),relative=0)
 end.setFont('NinzSans',7.2);end.setFillColor(INK);end.drawString(44,48,'NINZ.me | Educational use and references | Version 1.0');end.drawRightString(568,48,f'Page {len(r["pages"])+1} / {len(r["pages"])+1}')
 if y<78:raise ValueError('Reference page overflow: '+r['slug'])
 end.save();writer.add_page(PdfReader(buf).pages[0])
 # Correct working-page totals now that the reference sheet is included.
 with open(target,'wb') as f:writer.write(f)
 return target

if __name__=='__main__':
 for r in DATA:
  target=pdf(r)
  legacy=target.with_name(target.name.replace('_Print_', '_Digital_'))
  legacy.write_bytes(target.read_bytes())
  reader=PdfReader(target)
  assert not reader.get_fields(), target
  assert not any(a.get_object().get('/Subtype')=='/Widget' for p in reader.pages for a in p.get('/Annots', [])), target
  print(f'{r["resource_id"]}: {len(reader.pages)} pages, no form fields')
