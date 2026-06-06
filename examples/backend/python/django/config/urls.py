"""URL configuration for swagger2-doc Django example."""
from django.urls import path
from controllers.user_controller import UserListView, UserDetailView, UserCreateView
from drf_spectacular.views import SpectacularJSONAPIView, SpectacularSwaggerView, SpectacularRedocView

urlpatterns = [
    # API v1 routes
    path('api/v1/user/list', UserListView.as_view(), name='user-list'),
    path('api/v1/user/<int:user_id>', UserDetailView.as_view(), name='user-detail'),
    path('api/v1/user', UserCreateView.as_view(), name='user-create'),
    # OpenAPI schema
    path('api/v1/api-docs.json', SpectacularJSONAPIView.as_view(), name='schema'),
    # Swagger UI
    path('swagger-ui/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
    # ReDoc UI
    path('redoc/', SpectacularRedocView.as_view(url_name='schema'), name='redoc'),
]
