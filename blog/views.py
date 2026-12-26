from django.core.paginator import Paginator
from django.shortcuts import get_object_or_404, render

from .models import Post


def index(request):
    posts = Paginator(Post.objects.filter(is_published=True), 6).get_page(request.GET.get('page'))
    return render(request, 'index.html', {'posts': posts})


def post_detail(request, pk):
    post = get_object_or_404(Post, pk=pk, is_published=True)
    return render(request, 'post_detail.html', {'post': post})
