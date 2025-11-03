using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace EmployeeWebAPIService.Controllers
{
    public class EmployeeController : ApiController
    {
        public IEnumerable<Employee1> Get()
        {
            using (EmployeeDBEntities db = new EmployeeDBEntities())
            {
               return db.Employees1.ToList();
            }

        }

        public Employee1 Get(string code)
        {
            using (EmployeeDBEntities db = new EmployeeDBEntities())
            {
                return db.Employees1.FirstOrDefault(c=>c.code == code);
            }

        }
    }
}
