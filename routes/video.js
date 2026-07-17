
const express = require('express')
const pool = require('../db/pool')
const result = require('../utils/result')

const router = express.Router()

// GET ALL COURSES
router.get('/all-courses', (req, res) => {
  pool.query('SELECT * FROM courses', (err, data) => {
    res.send(result.createResult(err, data))
  })
})

// ADD COURSE
router.post('/add', (req, res) => {
  const {
    course_name,
    description,
    fees,
    start_date,
    end_date,
    video_expire_days
  } = req.body

  const sql = `
    INSERT INTO courses
    (course_name, description, fees, start_date, end_date, video_expire_days)
    VALUES (?, ?, ?, ?, ?, ?)
  `

  pool.query(sql, [
    course_name,
    description,
    fees,
    start_date,
    end_date,
    video_expire_days
  ], (err, data) => {
    res.send(result.createResult(err, data))
  })
})

// UPDATE COURSE
router.put('/update/:course_id', (req, res) => {
  const { course_id } = req.params
  const {
    course_name,
    description,
    fees,
    start_date,
    end_date,
    video_expire_days
  } = req.body

  const sql = `
    UPDATE courses SET
    course_name=?, description=?, fees=?,
    start_date=?, end_date=?, video_expire_days=?
    WHERE course_id=?
  `

  pool.query(sql, [
    course_name,
    description,
    fees,
    start_date,
    end_date,
    video_expire_days,
    course_id
  ], (err, data) => {
    res.send(result.createResult(err, data))
  })
})

// DELETE COURSE
router.delete('/delete/:course_id', (req, res) => {
  pool.query(
    'DELETE FROM courses WHERE course_id=?',
    [req.params.course_id],
    (err, data) => {
      res.send(result.createResult(err, data))
    }
  )
})

module.exports = router
