using Microsoft.EntityFrameworkCore;
using Mission10.Models;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddDbContext<BowlingLeagueContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.AllowAnyOrigin()
            .AllowAnyMethod()
            .AllowAnyHeader());
});

var app = builder.Build();

app.UseCors();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.MapGet("/bowlers", async (BowlingLeagueContext db) =>
{
    var result = await db.Bowlers
        .Include(b => b.Team) // Include the related Team
        .Where(b => b.Team.TeamName == "Marlins" || b.Team.TeamName == "Sharks")
        .Select(b => new
        {
            FullName = b.BowlerFirstName 
                       + (string.IsNullOrEmpty(b.BowlerMiddleInit) ? " " : " " + b.BowlerMiddleInit + " ") 
                       + b.BowlerLastName,
            b.BowlerAddress,
            b.BowlerCity,
            b.BowlerState,
            b.BowlerZip,
            b.BowlerPhoneNumber,
            TeamName = b.Team.TeamName
        })
        .ToListAsync();

    return Results.Ok(result);
});
app.Run();