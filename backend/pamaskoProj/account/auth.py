from rest_framework.permissions import AllowAny, BasePermission
from rest_framework.views import APIView

from .authentication import AccountJWTAuthentication, AuthedAccount


class IsSignedInAccount(BasePermission):
    message = "Log in to do this."

    def has_permission(self, request, view):
        return isinstance(request.user, AuthedAccount)


class PublicView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]


class SignedInView(APIView):
    authentication_classes = [AccountJWTAuthentication]
    permission_classes = [IsSignedInAccount]
