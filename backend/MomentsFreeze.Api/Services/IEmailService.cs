using MomentsFreeze.Api.Models.Entities;

namespace MomentsFreeze.Api.Services;

public interface IEmailService
{
    Task SendConsultationConfirmationAsync(ConsultationLead lead);
    Task SendAdminConsultationAlertAsync(ConsultationLead lead);
    Task SendFeedbackConfirmationAsync(FeedbackReview review);
    Task SendAdminFeedbackAlertAsync(FeedbackReview review);
}
