# One-pager template (Stage B)

`visual-example.html` is the exact source of `playwright-visual-poc/docs/one-pager.png`.
Copy it, replace the texts and the code snippet with real content from the new POC repo, then:

```bash
python3 -c "import segno; segno.make('https://github.com/MrCocaCola2088/<repo>', error='m').save('qr.svg', scale=10, border=2, dark='#020617')"
google-chrome --headless=new --no-sandbox --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1080,1350 --screenshot=$PWD/one-pager.png file://$PWD/one-pager.html
```

Check: the PNG is 1080×1350, nothing is cut off at the bottom, and the QR decodes to the repo URL.
Colours: background #0B1220 → #020617, accent cyan #22d3ee, code strings amber #fde68a.
