using System.ComponentModel.DataAnnotations;

namespace AIReactCandidateTracker.Web.Models;

public class AddCandidateRequest
{
    [Required, MaxLength(100)]
    public string FirstName { get; set; }
    [Required, MaxLength(100)]
    public string LastName { get; set; }
    [Required, EmailAddress, MaxLength(254)]
    public string Email { get; set; }
    [Required, Phone, MaxLength(40)]
    public string PhoneNumber { get; set; }
    [MaxLength(2000)]
    public string Notes { get; set; }
}
