using AIReactCandidateTracker.Data;
using AIReactCandidateTracker.Web.Models;
using Microsoft.AspNetCore.Mvc;

namespace AIReactCandidateTracker.Web.Controllers;

[ApiController]
[Route("api/candidates")]
public class CandidatesController : ControllerBase
{
    private readonly CandidateRepository _repository;

    public CandidatesController(CandidateRepository repository)
    {
        _repository = repository;
    }

    [HttpGet]
    public async Task<IActionResult> Get([FromQuery] CandidateStatus? status) =>
        Ok(await _repository.GetAll(status));

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var candidate = await _repository.GetById(id);
        return candidate == null ? NotFound() : Ok(candidate);
    }

    [HttpGet("getcounts")]
    public async Task<IActionResult> GetCounts() => Ok(new
    {
        pendingCount = await _repository.Count(CandidateStatus.Pending),
        confirmedCount = await _repository.Count(CandidateStatus.Confirmed),
        refusedCount = await _repository.Count(CandidateStatus.Refused)
    });

    [HttpPost("add")]
    public async Task<IActionResult> Add([FromBody] AddCandidateRequest request)
    {
        var candidate = new Candidate
        {
            FirstName = request.FirstName.Trim(),
            LastName = request.LastName.Trim(),
            Email = request.Email.Trim(),
            PhoneNumber = request.PhoneNumber.Trim(),
            Notes = request.Notes?.Trim(),
            Status = CandidateStatus.Pending
        };
        return Ok(await _repository.Add(candidate));
    }

    [HttpPost("{id:int}/status")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] UpdateCandidateStatusRequest request)
    {
        if (request.Status != CandidateStatus.Confirmed && request.Status != CandidateStatus.Refused)
            return BadRequest("A candidate can only be confirmed or refused.");

        if (await _repository.Decide(id, request.Status.Value) == 0)
        {
            if (await _repository.GetById(id) == null) return NotFound();
            return Conflict("This candidate has already been confirmed or refused.");
        }
        return NoContent();
    }
}
