from django.contrib import admin
from . models import Book

# Register your models here.
@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'author', 'isbn', 'category', 'price', 'stock')
    search_fields = ('title', 'author', 'isbn')
    list_filter = ('category', 'publisher')
    



