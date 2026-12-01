from django.urls import include, path

from . import views

urlpatterns = [
    path("api/health/", views.health),
    path("api/", include("account.urls")),
    path("api/", include("pamasko.urls")),
]
