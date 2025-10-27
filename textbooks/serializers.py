from rest_framework import serializers
from . models import Book
import re

class BookSerializer(serializers.ModelSerializer):
    class Meta:
        model=Book
        fields=[
            'id', 'title', 'author', 'isbn', 'category', 'publisher',
            'published_date', 'price', 'stock', 'description',
            'created_at', 'updated_at'
        ]
        read_only_fields=['id','created_at','updated_at']

    def validate_price(self, value):
        if value is None:
            return value
        if value <0:
             raise serializers.ValidationError("Price must be non-negative.")
        return value


    def validate_stock(self,value):
        if value is None:
            return value
        if value<0:
            raise serializers.ValidationError("Stock must be non-negative.")
        return value
    
    def validate_isbn(self,value):
        if not value:
            return value
        cleaned = re.sub(r'[^0-9Xx]', '', value)
        if not (len(cleaned) == 10 or len(cleaned) == 13):
            raise serializers.ValidationError("ISBN must be 10 or 13 characters (digits or X).")
        return value
 
    def validate(self, attrs):
        category = attrs.get('category', '') or ''
        publisher = attrs.get('publisher', '') or ''
        if category.lower() == 'programming' and not publisher:
            raise serializers.ValidationError("Publisher is recommended for Programming books.")
        return attrs