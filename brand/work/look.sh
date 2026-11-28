# render symbols at 300px and lockups at 160px tall, stacked on white
cd "$(dirname "$0")"; mkdir -p renders; out=$1; shift
for f in a b c; do rsvg-convert -h 300 $f-symbol.svg -o renders/$f-s.png; rsvg-convert -h 160 $f-lockup.svg -o renders/$f-l.png; done
python3 sheet.py renders/$out
