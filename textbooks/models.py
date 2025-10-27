from django.db import models
from django.core.exceptions import ValidationError
from django.core.validators import MinValueValidator
import re


def validate_isbn(self,value):
    if value in(None,''):
        return
    cleaned = re.sub(r'[^0-9Xx]', '', value)
    if not (len(cleaned) == 10 or len(cleaned) == 13):
        raise ValidationError("ISBN must be 10 or 13 characters (digits or X).")

# Create your models here.
class Book(models.Model):
    title=models.CharField(max_length=255)
    author=models.CharField(max_length=255)
    isbn=models.CharField(max_length=40,unique=True,null=True,blank=True)
    category = models.CharField(max_length=100, null=True, blank=True)
    publisher = models.CharField(max_length=255, null=True, blank=True)
    published_date = models.DateField(null=True, blank=True)
    price = models.DecimalField(max_digits=8, decimal_places=2, default=0.00)
    stock = models.IntegerField(default=0)
    description = models.TextField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.title}-{self.author}"
    
    def clean(self):
        if self.price is not None and self.price <0:
            raise ValidationError({'price': 'Price cannot be negative.'})
        if self.stock is not None and self.stock <0:
            raise ValidationError({'stock': 'Stock cannot be negative.'})
