from django.urls import path
from .views import BlogCategoryListView, BlogPostListView, BlogPostDetailView

urlpatterns = [
    path('blog/categories/', BlogCategoryListView.as_view(), name='blog-category-list'),
    path('blog/posts/', BlogPostListView.as_view(), name='blog-post-list'),
    path('blog/posts/<slug:slug>/', BlogPostDetailView.as_view(), name='blog-post-detail'),
]
