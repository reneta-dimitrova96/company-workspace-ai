from rest_framework import serializers

from ideas.models import Idea


class IdeaSerializer(serializers.ModelSerializer):
    votes_count = serializers.IntegerField(read_only=True)
    has_voted = serializers.BooleanField(read_only=True)

    class Meta:
        model = Idea
        fields = ['id', 'company', 'created_by', 'title', 'description', 'status', 'created_at', 'updated_at',
                  'votes_count', 'has_voted']
        read_only_fields = ['id', 'company', 'created_by', 'created_at', 'updated_at', 'votes_count']
