using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Gym.Core.Entities
{
    public class Payment
    {
        public Guid payment_id { get; set; }
        public Guid subscription_id { get; set; }
        public long amount { get; set; }
        public string method { get; set; } = null!;
        public string status { get; set; } = "pending";
        public DateTime timestamp { get; set; }
    }
}
