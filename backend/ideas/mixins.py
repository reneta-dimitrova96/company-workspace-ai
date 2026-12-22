from django.db.models import Count, Exists, OuterRef
from ideas.models import Idea, IdeaVote


class CompanyIdeaQuerysetMixin:
    def get_queryset(self):
        user_ideas = (
            Idea.objects
            .filter(company=self.request.user.company)
            .annotate(votes_count=Count("idea_votes"),
                      has_voted=Exists(
                            IdeaVote.objects.filter(
                                idea_id=OuterRef("pk"),
                                user_id=self.request.user.pk,
                            )
            ), )
        )

        return user_ideas
