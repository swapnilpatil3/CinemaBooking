using CineReserve.API.Models;
using Microsoft.EntityFrameworkCore;
using System.Reflection.Emit;

namespace CineReserve.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(
            DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<Movie> Movies { get; set; }

        public DbSet<Showtime> Showtimes { get; set; }

        public DbSet<Booking> Bookings { get; set; }

        public DbSet<TicketDetail> TicketDetails { get; set; }

        public DbSet<User> Users { get; set; }

        protected override void OnModelCreating(
            ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<TicketDetail>()
                .HasIndex(x => new
                {
                    x.ShowtimeId,
                    x.RowNumber,
                    x.SeatNumber
                })
                .IsUnique();
        }
    }
}