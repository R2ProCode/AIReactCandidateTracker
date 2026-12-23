using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace AIReactCandidateTracker.Data;

public class AIReactCandidateTrackerDataContextFactory : IDesignTimeDbContextFactory<AIReactCandidateTrackerDataContext>
{
    public AIReactCandidateTrackerDataContext CreateDbContext(string[] args)
    {
        var config = new ConfigurationBuilder()
           .SetBasePath(Path.Combine(Directory.GetCurrentDirectory(), 
           $"..{Path.DirectorySeparatorChar}AIReactCandidateTracker.Web"))
           .AddJsonFile("appsettings.json")
           .AddJsonFile("appsettings.local.json", optional: true, reloadOnChange: true).Build();

        return new AIReactCandidateTrackerDataContext(config.GetConnectionString("ConStr"));
    }
}