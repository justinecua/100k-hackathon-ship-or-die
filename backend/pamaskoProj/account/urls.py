from django.urls import path

from . import views

urlpatterns = [
    path("register/", views.RegisterAccount.as_view(), name="register"),
    path("login/", views.LoginAccount.as_view(), name="login"),
    path("logout/", views.LogoutAccount.as_view(), name="logout"),
    path("refresh-token/", views.RefreshAccessToken.as_view(), name="refresh-token"),
    path("my-account/", views.MyAccount.as_view(), name="my-account"),
]
