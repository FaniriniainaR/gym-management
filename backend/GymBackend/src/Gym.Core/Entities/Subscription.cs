using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Gym.Core.Entities
{
    public class Subscription
    {
        public Guid subscription_id { get; set; }
        public Guid membre_id { get; set; }
        public int plan_id { get; set; }
        public DateTime start_date { get; set; }
        public DateTime end_date { get; set; }
        public string status { get; set; } = "Active";

        // navigation (optionnel)
        // public Member? Member { get; set; }
        // public Plan? Plan { get; set; }
    }
}
