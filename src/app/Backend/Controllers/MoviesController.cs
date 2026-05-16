using Microsoft.AspNetCore.Mvc;

namespace CineReserve.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MoviesController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetMovies()
        {
            var movies = new[]
            {
                new
                {
                    Id = 1,
                    Title = "Leo",
                    Genre = "Action",
                    Duration = "2h 30m"
                },
                new
                {
                    Id = 2,
                    Title = "KGF",
                    Genre = "Action",
                    Duration = "2h 45m"
                },
                new
                {
                    Id = 3,
                    Title = "Kantara",
                    Genre = "Drama",
                    Duration = "2h 20m"
                },
                new
                {
                    Id = 4,
                    Title = "Salaar",
                    Genre = "Action",
                    Duration = "2h 50m"
                }
            };

            return Ok(movies);
        }
    }
}