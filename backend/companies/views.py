from rest_framework.generics import ListAPIView

from companies.serializers import CompanyUserSerializer
from users.models import User
from users.permissions import IsOwnerOrAdmin, HasCompany


class CompanyUsersAPIView(ListAPIView):
    permission_classes = [IsOwnerOrAdmin, HasCompany]
    serializer_class = CompanyUserSerializer

    def get_queryset(self):
        company_users = User.objects.filter(company=self.request.user.company)
        return company_users
