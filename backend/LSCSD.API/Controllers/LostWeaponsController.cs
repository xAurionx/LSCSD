using Microsoft.AspNetCore.Mvc;
using LSCSD.Application.DTOs;
using LSCSD.Application.Interfaces;

namespace LSCSD.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LostWeaponsController : ControllerBase
    {
        private readonly ILostWeaponService _lostWeaponService;

        public LostWeaponsController(ILostWeaponService lostWeaponService)
        {
            _lostWeaponService = lostWeaponService;
        }

        [HttpPost]
        public async Task<IActionResult> CreateLostWeapon([FromBody] CreateLostWeaponDto dto)
        {
            try
            {
                var lostWeapon = await _lostWeaponService.CreateLostWeaponAsync(dto);
                return CreatedAtAction(nameof(GetLostWeapon), new { id = lostWeapon.Id }, lostWeapon);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetLostWeapon(string id)
        {
            var lostWeapon = await _lostWeaponService.GetLostWeaponByIdAsync(id);
            if (lostWeapon == null)
                return NotFound();
            
            return Ok(lostWeapon);
        }

        [HttpGet]
        public async Task<IActionResult> GetAllLostWeapons()
        {
            var lostWeapons = await _lostWeaponService.GetAllLostWeaponsAsync();
            return Ok(lostWeapons);
        }

        [HttpGet("search/{serialNumber}")]
        public async Task<IActionResult> SearchBySerialNumber(string serialNumber)
        {
            var lostWeapons = await _lostWeaponService.SearchBySerialNumberAsync(serialNumber);
            return Ok(lostWeapons);
        }

        [HttpPut("{id}/status")]
        public async Task<IActionResult> UpdateStatus(string id, [FromBody] UpdateLostWeaponStatusDto dto)
        {
            try
            {
                var lostWeapon = await _lostWeaponService.UpdateStatusAsync(id, dto);
                if (lostWeapon == null)
                    return NotFound();
                
                return Ok(lostWeapon);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpPost("{id}/communication")]
        public async Task<IActionResult> AddCommunication(string id, [FromBody] AddLostWeaponCommunicationDto dto)
        {
            try
            {
                var lostWeapon = await _lostWeaponService.AddCommunicationAsync(id, dto);
                if (lostWeapon == null)
                    return NotFound();
                
                return Ok(lostWeapon);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }
    }
}
