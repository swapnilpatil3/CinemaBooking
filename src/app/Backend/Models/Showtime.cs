namespace CineReserve.API.Models
{
    public class Showtime
    {
        public int ShowtimeId { get; set; }

        public int MovieId { get; set; }

        public DateTime ShowDate { get; set; }

        public decimal BasePrice { get; set; }

        public Movie? Movie { get; set; }
    }
}