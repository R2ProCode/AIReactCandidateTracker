using Microsoft.EntityFrameworkCore;

namespace AIReactCandidateTracker.Data;

public class AIReactCandidateTrackerDataContext : DbContext
{
    public DbSet<Candidate> Candidates { get; set; }
    private readonly string _connectionString;

    public AIReactCandidateTrackerDataContext(string connectionString)
    {
        _connectionString = connectionString;
    }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseSqlServer(_connectionString);
    }
    
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        foreach (var relationship in modelBuilder.Model.GetEntityTypes().SelectMany(e => e.GetForeignKeys()))
        {
            relationship.DeleteBehavior = DeleteBehavior.Restrict;
        }
    }
}
