using CineReserve.API.Data;
using CineReserve.API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CineReserve.API.Controllers
{
    [ApiController]
    [Route("api/shows")]
    public class ShowsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ShowsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetShows()
        {
            var shows = _context.Showtimes
                .Include(x => x.Movie)
                .ToList();

            return Ok(shows);
        }

        [Authorize(Roles = "Admin")]
        [HttpPost]
        public IActionResult AddShow(Showtime show)
        {
            var movieExists = _context.Movies
                .Any(x => x.MovieId == show.MovieId);

            if (!movieExists)
            {
                return BadRequest(new
                {
                    Message = "Movie Not Found"
                });
            }

            _context.Showtimes.Add(show);

            _context.SaveChanges();

            return Ok(new
            {
                Message = "Show Added Successfully",
                Data = show
            });
        }

        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public IActionResult DeleteShow(int id)
        {
            var show = _context.Showtimes
                .FirstOrDefault(x => x.ShowtimeId == id);

            if (show == null)
            {
                return NotFound(new
                {
                    Message = "Show Not Found"
                });
            }

            _context.Showtimes.Remove(show);

            _context.SaveChanges();

            return Ok(new
            {
                Message = "Show Deleted Successfully"
            });
        }
    }
}