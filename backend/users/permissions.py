from rest_framework.permissions import BasePermission, SAFE_METHODS

from users.models import User


class IsOwnerOrAdmin(BasePermission):
    def has_permission(self, request, view):
        if request.user.is_authenticated and request.user.role in [User.Roles.OWNER, User.Roles.ADMIN]:
            return True

        return False


class IsOwner(BasePermission):
    def has_permission(self, request, view):
        if request.user.is_authenticated and request.user.role == User.Roles.OWNER:
            return True

        return False


class IsOwnerOrAdminOrReadOnly(BasePermission):
    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True

        if request.method in ["PUT", "PATCH", "DELETE"] and request.user.role in [
            User.Roles.OWNER, User.Roles.ADMIN]:
            return True

        return False


class HasCompany(BasePermission):
    def has_permission(self, request, view):
        if request.user.is_authenticated and request.user.company_id is not None:
            return True
        return False


class CanManageTicket(BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.method in SAFE_METHODS:
            return True

        if request.user.role in [User.Roles.OWNER, User.Roles.ADMIN]:
            return True

        return (
                request.method == "PATCH"
                and request.user.role == User.Roles.EMPLOYEE
                and obj.assigned_to_id == request.user.id
        )
