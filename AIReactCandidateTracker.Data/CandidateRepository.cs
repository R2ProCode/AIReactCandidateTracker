using Microsoft.EntityFrameworkCore;

namespace AIReactCandidateTracker.Data;

public class CandidateRepository
{
    private readonly AIReactCandidateTrackerDataContext _context;

    public CandidateRepository(AIReactCandidateTrackerDataContext context)
    {
        _context = context;
    }

    public Task<List<Candidate>> GetAll(CandidateStatus? status = null)
    {
        var query = _context.Candidates.AsNoTracking();
        if (status.HasValue) query = query.Where(c => c.Status == status.Value);
        return query.OrderBy(c => c.LastName).ThenBy(c => c.FirstName).ToListAsync();
    }

    public Task<int> Count(CandidateStatus status) =>
        _context.Candidates.CountAsync(c => c.Status == status);

    public Task<Candidate> GetById(int id) =>
        _context.Candidates.AsNoTracking().FirstOrDefaultAsync(c => c.Id == id);

    public async Task<Candidate> Add(Candidate candidate)
    {
        _context.Candidates.Add(candidate);
        await _context.SaveChangesAsync();
        return candidate;
    }

    public Task<int> Decide(int id, CandidateStatus status)
    {
        if (status != CandidateStatus.Confirmed && status != CandidateStatus.Refused)
            throw new ArgumentOutOfRangeException(nameof(status));

        return _context.Candidates
            .Where(c => c.Id == id && c.Status == CandidateStatus.Pending)
            .ExecuteUpdateAsync(setters => setters.SetProperty(c => c.Status, status));
    }
}
