using CineReserve.API.Data;
using CineReserve.API.DTOs;
using CineReserve.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace CineReserve.API.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("login")]
        public IActionResult Login(LoginDto dto)
        {
            var user = _context.Users.FirstOrDefault(x =>
                x.Email == dto.Email &&
                x.Password == dto.Password);

            if (user == null)
            {
                return Unauthorized(new
                {
                    Message = "Invalid Credentials"
                });
            }

            var claims = new[]
            {
                new Claim(
                    ClaimTypes.Name,
                    user.Name),

                new Claim(
                    ClaimTypes.Role,
                    user.Role),

                new Claim(
                    ClaimTypes.NameIdentifier,
                    user.UserId.ToString())
            };

            var key =
                new SymmetricSecurityKey(
                    Encoding.UTF8.GetBytes(
                        "THIS_IS_MY_SUPER_SECRET_JWT_KEY_123456789"));

            var creds =
                new SigningCredentials(
                    key,
                    SecurityAlgorithms.HmacSha256);

            var token =
                new JwtSecurityToken(
                    claims: claims,
                    expires: DateTime.Now.AddHours(2),
                    signingCredentials: creds);

            var jwt =
                new JwtSecurityTokenHandler()
                .WriteToken(token);

            return Ok(new
            {
                Token = jwt,
                User = user.Name,
                Role = user.Role,
                UserId = user.UserId
            });
        }

        [HttpPost("register")]
        public IActionResult Register(RegisterDto dto)
        {
            if (_context.Users.Any(x => x.Email == dto.Email))
            {
                return BadRequest(new
                {
                    Message = "User already exists"
                });
            }

            var user = new User
            {
                Name = $"{dto.FirstName} {dto.LastName}".Trim(),
                Email = dto.Email,
                Password = dto.Password,
                CreditBalance = 1000,
                Role = "User"
            };

            _context.Users.Add(user);
            _context.SaveChanges();

            var claims = new[]
            {
                new Claim(ClaimTypes.Name, user.Name),
                new Claim(ClaimTypes.Role, user.Role),
                new Claim(ClaimTypes.NameIdentifier, user.UserId.ToString())
            };

            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes("THIS_IS_MY_SUPER_SECRET_JWT_KEY_123456789"));

            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                claims: claims,
                expires: DateTime.Now.AddHours(2),
                signingCredentials: creds);

            var jwt = new JwtSecurityTokenHandler().WriteToken(token);

            return Ok(new
            {
                Token = jwt,
                User = user.Name,
                Role = user.Role,
                UserId = user.UserId
            });
        }
    }
}
