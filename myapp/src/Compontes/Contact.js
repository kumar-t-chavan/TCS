import React, { useState } from 'react'

const Contact = () => {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    location: ''
  });

  const click = () => {
    alert("Application Done");
  };

  const clear = () => {
    setForm({
      username: '',
      email: '',
      password: '',
      location: ''
    });
  };

  return (
    <div>
      <div className='main-section-contact'>
        <div className='start-contact'>
          <div className="container-contact-1">
            <div>
              <label htmlFor="username">Username : </label>
              <input
                type="text"
                id='username'
                value={form.username}
                onChange={e => setForm({ ...form, username: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="email">Email : </label>
              <input
                type="email"
                id='email'
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="password">Password : </label>
              <input
                type="password"
                id='password'
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="location"> Location</label>
              <input
                list="loca"
                name="location"
                id="location"
                value={form.location}
                onChange={e => setForm({ ...form, location: e.target.value })}
              />
              <datalist id='loca'>
                <option value="MUMBAI"></option>
                <option value="PUNE"></option>
                <option value="HYDRABAD"></option>
                <option value="BANGALORE"></option>
                <option value="GUJARAT"></option>
              </datalist>
            </div>

           <div id='btn512'>
             <button className='btn' onClick={click}>Submit</button>
            <button className='btn' onClick={clear}>Clear Data</button>
           </div>
          </div>
          <div className='container-contact-2'>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30766412.064051345!2d60.982761040022645!3d19.726858892884508!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e0!3m2!1sen!2sin!4v1756965120646!5m2!1sen!2sin"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map of India"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact