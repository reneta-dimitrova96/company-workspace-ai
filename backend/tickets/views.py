from django.shortcuts import get_object_or_404
from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView
from rest_framework.permissions import IsAuthenticated

from tickets.models import Ticket, TicketComment
from tickets.serializers import TicketSerializer, TicketCommentSerializer
from users.permissions import IsOwnerOrAdminOrReadOnly, HasCompany, CanManageTicket


class TicketListCreateView(ListCreateAPIView):
    serializer_class = TicketSerializer
    permission_classes = [IsAuthenticated, HasCompany]

    def get_queryset(self):
        company_tickets = Ticket.objects.filter(company=self.request.user.company)
        return company_tickets

    def perform_create(self, serializer):
        serializer.save(company=self.request.user.company, created_by=self.request.user, status=Ticket.Statuses.OPEN)


class TicketDetailView(RetrieveUpdateDestroyAPIView):
    serializer_class = TicketSerializer
    permission_classes = [IsAuthenticated, CanManageTicket, HasCompany]

    def get_queryset(self):
        company_tickets = Ticket.objects.filter(company=self.request.user.company)
        return company_tickets


class TicketCommentListCreateView(ListCreateAPIView):
    serializer_class = TicketCommentSerializer
    permission_classes = [IsAuthenticated, HasCompany]

    def get_ticket(self):
        return get_object_or_404(
            Ticket,
            pk=self.kwargs.get("ticket_id"),
            company=self.request.user.company,
        )

    def get_queryset(self):
        ticket = self.get_ticket()
        ticket_comments = TicketComment.objects.filter(ticket=ticket)
        return ticket_comments

    def perform_create(self, serializer):
        ticket = self.get_ticket()
        serializer.save(ticket=ticket, author=self.request.user)
