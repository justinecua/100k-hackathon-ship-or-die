from django.urls import path

from . import views

urlpatterns = [
    path("create-pamasko/", views.CreatePamasko.as_view(), name="create-pamasko"),
    path("sent-pamaskos/", views.SentPamaskos.as_view(), name="sent-pamaskos"),
    path("delete-pamasko/", views.DeletePamasko.as_view(), name="delete-pamasko"),
    path("find-pamasko/", views.FindPamasko.as_view(), name="find-pamasko"),
    path("open-pamasko/", views.OpenPamasko.as_view(), name="open-pamasko"),
]
