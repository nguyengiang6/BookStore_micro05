from rest_framework.views import APIView
from rest_framework.response import Response
import random


class Recommend(APIView):

    def get(self, request):

        books = [1,2,3,4,5]

        recommend = random.sample(books, 3)

        return Response({"recommend": recommend})