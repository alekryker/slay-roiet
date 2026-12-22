---
---
{% assign files = site.static_files | sort: "path" %}window.PHOTOS = [{% for f in files %}{% if f.path contains "/photos/" %}{{ f.path | jsonify }},{% endif %}{% endfor %}];
