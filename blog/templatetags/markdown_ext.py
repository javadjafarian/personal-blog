import markdown
from django import template
from django.utils.safestring import mark_safe

register = template.Library()


@register.filter(name='markdown')
def markdown_filter(value):
    html = markdown.markdown(
        value,
        extensions=[
            'markdown.extensions.fenced_code',
            'markdown.extensions.codehilite',
        ],
        extension_configs={
            'codehilite': {
                'css_class': 'codehilite',
                'guess_lang': False,
            }
        }
    )
    return mark_safe(html)