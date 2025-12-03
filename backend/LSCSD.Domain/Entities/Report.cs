using MongoDB.Bson.Serialization.Attributes;

namespace LSCSD.Domain.Entities
{
    public class Report : BaseEntity
    {
        [BsonElement("reportType")]
        public string ReportType { get; set; } = string.Empty;

        [BsonElement("reporterName")]
        public string ReporterName { get; set; } = string.Empty;

        [BsonElement("reporterPhone")]
        public string ReporterPhone { get; set; } = string.Empty;

        [BsonElement("reporterEmail")]
        public string ReporterEmail { get; set; } = string.Empty;

        [BsonElement("incidentDate")]
        public DateTime IncidentDate { get; set; }

        [BsonElement("incidentTime")]
        public string IncidentTime { get; set; } = string.Empty;

        [BsonElement("location")]
        public string Location { get; set; } = string.Empty;

        [BsonElement("description")]
        public string Description { get; set; } = string.Empty;

        [BsonElement("witnessName")]
        public string? WitnessName { get; set; }

        [BsonElement("witnessContact")]
        public string? WitnessContact { get; set; }

        [BsonElement("status")]
        public string Status { get; set; } = "Pendiente";

        [BsonElement("reportNumber")]
        public string ReportNumber { get; set; } = string.Empty;

        [BsonElement("assignedOfficer")]
        public string? AssignedOfficer { get; set; }
    }
}
