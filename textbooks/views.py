from rest_framework.views import APIView
from django.shortcuts import render
from django_filters.rest_framework import DjangoFilterBackend
from.models import Book
from.serializers import BookSerializer
from rest_framework import viewsets, filters, status
from rest_framework.response import Response
from django.db import IntegrityError
from rest_framework import serializers
from rest_framework.permissions import IsAuthenticatedOrReadOnly

# Create your views here.
class BookViewSet(viewsets.ModelViewSet):
    queryset=Book.objects.all().order_by('-created_at')
    serializer_class=BookSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    filter_backends=[DjangoFilterBackend,filters.SearchFilter]
    filterset_fields=['category','author','publisher']
    search_fields = ['title', 'author', 'isbn', 'description']

    
    def perform_create(self, serializer):
        try:
            serializer.save()
        except IntegrityError as e:
            if 'unique' in str(e).lower() or 'isbn' in str(e).lower():
                raise serializers.ValidationError({'isbn': ['Book with this ISBN already exists.']})
            raise

