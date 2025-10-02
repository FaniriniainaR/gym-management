using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Gym.Core.Entities
{
    public class Plan
    {
        public int plan_id { get; set; }
        public string name { get; set; } = null!;
        //public string? Description { get; set; }
        public long price { get; set; }
        public int duration_months { get; set; }
        //public DateTime CreatedAt { get; set; }
    }
}
