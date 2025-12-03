using Microsoft.AspNetCore.Mvc;
using LSCSD.Application.DTOs;
using LSCSD.Application.Interfaces;

namespace LSCSD.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class NewsController : ControllerBase
    {
        private readonly INewsArticleService _newsArticleService;

        public NewsController(INewsArticleService newsArticleService)
        {
            _newsArticleService = newsArticleService;
        }

        [HttpPost]
        public async Task<IActionResult> CreateArticle([FromBody] CreateNewsArticleDto dto)
        {
            try
            {
                var article = await _newsArticleService.CreateArticleAsync(dto);
                return CreatedAtAction(nameof(GetArticle), new { id = article.Id }, article);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetArticle(string id)
        {
            var article = await _newsArticleService.GetArticleByIdAsync(id);
            if (article == null)
                return NotFound();
            
            return Ok(article);
        }

        [HttpGet]
        public async Task<IActionResult> GetPublishedArticles()
        {
            var articles = await _newsArticleService.GetPublishedArticlesAsync();
            return Ok(articles);
        }

        [HttpGet("featured")]
        public async Task<IActionResult> GetFeaturedArticles()
        {
            var articles = await _newsArticleService.GetFeaturedArticlesAsync();
            return Ok(articles);
        }
    }
}
