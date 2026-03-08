const express = require('express');
const supabase = require("../supabaseClient");
const validateEnrollment = require("../middleware/validateEnrollment");

const router = express.Router();

router.get('/courses', async(req, res) => {
    try{
        const { data: courses, error} = await supabase.from('courses').select('*');
        if(error) throw error;
        res.json(courses);
    } catch(error) {
        res.status(500).json({error: error.message});
    }
});

router.post('/enroll', validateEnrollment, async(req, res) => {
    try{
        const { student_name, course_id} = req.body;
        const { data: course} = await supabase.from ('courses').select('id').eq('id', course_id).single();
        if(!course) {
            return res.status(404).json({error: 'course not found'});

        }
        const { data: enrollment, error} = await supabase
          .from('enrollments')
          .insert([{student_name,course_id}])
          .select()
          .single();
        if(error) throw error;
        res.status(201).json(enrollment);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
})

router.get('/courses/:id/enrollments', async(req,res) => {
    try{
        const {id} = req.params;
        const {data: enrollments, error} = await supabase
          .from('enrollments')
          .select('student_name, course_id')
          .eq('course_id', id);
        if(error) throw error;
        res.json(enrollments);
    } catch (error){
        res.status(500).json({error: error.message});
    }
})

module.exports = router;