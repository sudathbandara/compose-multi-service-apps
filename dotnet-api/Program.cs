using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using StackExchange.Redis;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddSingleton<IConnectionMultiplexer>(
    ConnectionMultiplexer.Connect(Environment.GetEnvironmentVariable("REDIS_HOST") ?? "redis:6379")
);

var app = builder.Build();

app.MapGet("/api/dotnet", () => "Hello from .NET 8 API 🟦");
app.MapGet("/api/cache", async (IConnectionMultiplexer redis) =>
{
    var db = redis.GetDatabase();
    await db.StringSetAsync("message", "Hello from Redis 👋");
    return await db.StringGetAsync("message");
});

app.Run();
