using System.Text.RegularExpressions;

namespace AdminPortal.Application.Tests.Database;

public class MigrationScriptsTests
{
    private static string MigrationsDir()
    {
        var dir = new DirectoryInfo(AppContext.BaseDirectory);
        while (dir != null && !Directory.Exists(Path.Combine(dir.FullName, "database", "migrations")))
            dir = dir.Parent;
        Assert.NotNull(dir);
        return Path.Combine(dir!.FullName, "database", "migrations");
    }

    private static string[] Files() =>
        Directory.GetFiles(MigrationsDir(), "*.sql").OrderBy(f => f, StringComparer.Ordinal).ToArray();

    [Fact]
    public void Migrations_FollowNamingAndAreContiguous()
    {
        var files = Files();
        Assert.NotEmpty(files);
        var regex = new Regex(@"^V(\d{4})__[A-Za-z0-9_]+\.sql$");
        var versions = new List<int>();
        foreach (var f in files)
        {
            var m = regex.Match(Path.GetFileName(f));
            Assert.True(m.Success, $"Bad migration name: {f}");
            versions.Add(int.Parse(m.Groups[1].Value));
        }
        Assert.Equal(Enumerable.Range(1, versions.Count), versions);
    }

    [Fact]
    public void Migrations_ContainNoCredentials()
    {
        foreach (var f in Files())
            Assert.DoesNotMatch(@"(?i)\b(password|pwd)\s*=", File.ReadAllText(f));
    }

    [Fact]
    public void Migrations_ConstraintAndIndexNamesUseStandardPrefixes()
    {
        var constraint = new Regex(@"CONSTRAINT\s+(\w+)", RegexOptions.IgnoreCase);
        var index = new Regex(@"CREATE\s+(?:UNIQUE\s+)?(?:NONCLUSTERED\s+|CLUSTERED\s+)?INDEX\s+(\w+)", RegexOptions.IgnoreCase);
        foreach (var f in Files())
        {
            var text = File.ReadAllText(f);
            foreach (Match m in constraint.Matches(text))
                Assert.Matches(@"^(PK|FK|UQ|DF|CK)_", m.Groups[1].Value);
            foreach (Match m in index.Matches(text))
                Assert.Matches(@"^(IX|UQ)_", m.Groups[1].Value);
        }
    }
}
