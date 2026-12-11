from urllib.request import urlopen, Request
from html.parser import HTMLParser

class MetaParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.image = None
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'meta' and (attrs.get('property') == 'og:image' or attrs.get('name') == 'twitter:image'):
            self.image = attrs.get('content')

urls = [
    'https://www.realestatebeyondlimits.com/',
    'https://www.vaanisworld.com/',
    'https://tercel-website-plum.vercel.app/',
    'https://www.leonparrish.com/',
    'https://drhanidalati.com/',
    'https://authorsabeenasheikh.com/',
    'https://sbfworld.com/',
    'https://otibibrown.net/',
]
for url in urls:
    try:
        r = urlopen(Request(url, headers={'User-Agent':'Mozilla/5.0'}), timeout=12)
        parser = MetaParser()
        parser.feed(r.read().decode('utf-8', errors='replace'))
        print(r.status, url, parser.image or 'no og image')
    except Exception as e:
        print(url, type(e).__name__, str(e)[:100])
