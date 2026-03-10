import requests
from django.http import JsonResponse

def books(request):

    try:
        res = requests.get("http://book-service:8000/books/")
        return JsonResponse(res.json(), safe=False)

    except Exception as e:
        return JsonResponse({"error": str(e)})

def customers(request):

    res = requests.get("http://customer-service:8000/customers/")
    return JsonResponse(res.json(),safe=False)