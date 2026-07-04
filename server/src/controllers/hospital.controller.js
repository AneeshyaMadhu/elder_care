import Hospital from '../models/Hospital.js';

export const getAllHospitals = async (req, res) => {
  try {
    const { search, state, district, category } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { address: { $regex: search, $options: 'i' } },
        { specialties: { $regex: search, $options: 'i' } }
      ];
    }

    if (state) query.state = state;
    if (district) query.district = district;
    if (category) query.category = category;

    const hospitals = await Hospital.find(query).limit(100); // Limit for performance

    res.status(200).json({
      success: true,
      data: hospitals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching hospitals',
      error: error.message
    });
  }
};

export const getHospitalById = async (req, res) => {
  try {
    const hospital = await Hospital.findById(req.params.id);
    if (!hospital) {
      return res.status(404).json({ success: false, message: 'Hospital not found' });
    }
    res.status(200).json({ success: true, data: hospital });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching hospital', error: error.message });
  }
};
