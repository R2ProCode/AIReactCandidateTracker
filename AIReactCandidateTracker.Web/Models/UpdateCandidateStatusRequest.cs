using AIReactCandidateTracker.Data;
using System.ComponentModel.DataAnnotations;

namespace AIReactCandidateTracker.Web.Models;

public class UpdateCandidateStatusRequest
{
    [Required, EnumDataType(typeof(CandidateStatus))]
    public CandidateStatus? Status { get; set; }
}
