namespace CineReserve.API.Models
{
    public class Movie
    {
        public int MovieId { get; set; }

        public string Title { get; set; }

        public string Genre { get; set; }

        public int Duration { get; set; }

        public ICollection<Showtime>? Showtimes { get; set; }
    }
}