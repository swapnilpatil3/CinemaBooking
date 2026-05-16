using CineReserve.API.Data;
using CineReserve.API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Data;

namespace CineReserve.API.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/bookings")]
    public class BookingsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public BookingsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> BookSeats(
            BookingRequest request)
        {
            using var transaction =
                await _context.Database
                .BeginTransactionAsync(
                    IsolationLevel.Serializable);

            try
            {
                var user = await _context.Users
                    .FirstOrDefaultAsync(x =>
                        x.UserId == request.UserId);

                if (user == null)
                {
                    return BadRequest(new
                    {
                        Message = "User Not Found"
                    });
                }

                decimal totalAmount = 0;

                foreach (var seat in request.Seats)
                {
                    bool alreadyBooked =
                        await _context.TicketDetails
                        .AnyAsync(x =>
                            x.ShowtimeId ==
                                request.ShowtimeId &&

                            x.RowNumber ==
                                seat.RowNumber &&

                            x.SeatNumber ==
                                seat.SeatNumber);

                    if (alreadyBooked)
                    {
                        return BadRequest(new
                        {
                            Message =
                                "Seat Already Reserved"
                        });
                    }

                    totalAmount +=
                        seat.RowNumber == "H"
                        ? 300
                        : 150;
                }

                if (user.CreditBalance < totalAmount)
                {
                    return BadRequest(new
                    {
                        Message =
                            "Insufficient Balance"
                    });
                }

                user.CreditBalance -= totalAmount;

                var booking = new Booking
                {
                    UserId = request.UserId,

                    ShowtimeId = request.ShowtimeId,

                    BookingReference =
                        Guid.NewGuid().ToString(),

                    TotalAmount = totalAmount,

                    BookingDate = DateTime.Now
                };

                _context.Bookings.Add(booking);

                await _context.SaveChangesAsync();

                foreach (var seat in request.Seats)
                {
                    _context.TicketDetails.Add(
                        new TicketDetail
                        {
                            BookingId =
                                booking.BookingId,

                            ShowtimeId =
                                request.ShowtimeId,

                            RowNumber =
                                seat.RowNumber,

                            SeatNumber =
                                seat.SeatNumber,

                            Price =
                                seat.RowNumber == "H"
                                ? 300
                                : 150
                        });
                }

                await _context.SaveChangesAsync();

                await transaction.CommitAsync();

                return Ok(new
                {
                    Message = "Booking Successful",

                    BookingReference =
                        booking.BookingReference,

                    TotalAmount = totalAmount
                });
            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();

                return BadRequest(new
                {
                    Message = ex.Message
                });
            }
        }
    }

    public class BookingRequest
    {
        public int UserId { get; set; }

        public int ShowtimeId { get; set; }

        public List<SeatRequest> Seats { get; set; }
    }

    public class SeatRequest
    {
        public string RowNumber { get; set; }

        public int SeatNumber { get; set; }
    }
}