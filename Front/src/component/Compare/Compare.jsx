import React, { useEffect, useState } from 'react'
import Navbarpage from '../Navbar/TopNavbar'
import {
  MDBBtn,
  MDBCardBody,
  MDBContainer,
  MDBTextArea,
  MDBRow,
  MDBCol,
} from "mdb-react-ui-kit";

import axios from 'axios';
import classNames from 'classnames'
import '../Compare/compare.css'

const Compare = () => {
  const [originalText, setoriginalText] = useState('')
  const [typedText, settypedText] = useState('');
  const [hideTable, sethideTable] = useState(true);
  const [hideCountingArea, sethideCountingArea] = useState(true);
  const [totalWords, setTotalWords] = useState([]);
  const [typedWords, setTypedWords] = useState([]);
  const [halfMistakes, sethalfMistakes] = useState([]);
  const [fullMistakes, setfullMistakes] = useState([]);
  const [totalMistakes, settotalMistakes] = useState([]);
  const [result, setResult] = useState([])

  const CheckClick = () => {
    sethideTable(false)
    sethideCountingArea(false)
    axios.post('http://localhost:8000/text', {
      firstText: originalText,
      secondText: typedText
    })
      .then(function (response) {
        let arra = response.data.textCompare
        console.log(arra)
        setResult(arra)
        setTotalWords(response.data.totalWords)
        setTypedWords(response.data.typedWords)
        sethalfMistakes(response.data.halfMistakes)
        setfullMistakes(response.data.fullMistakes)
        settotalMistakes(response.data.totalMistakes)
      })
      .catch(function (error) {
        console.log(error);
      });
  };
  const ResetClick = () => {
    setoriginalText("")
    settypedText("");
    setResult([])
    sethideTable(true)
    sethideCountingArea(true)
  }


  return (
    <>
      <Navbarpage />
      <div className='row dflex' hidden={hideCountingArea}>
        <div className='col-md-8'>
          <div className='row'>
            <div className='col-md-5'>
              <div className='form-group row'>
                <label className='col-md-12 col-sm-12 col-xs-3'> Total Words: {totalWords}</label>
              </div>
            </div>
            <div className='col-md-5'>
              <div className='form-group row'>
                <label className='col-md-12 col-sm-12 col-xs-3'> Typed Words: {typedWords}</label>
              </div>
            </div>
          </div>
          <div className='row'>
            <div className='col-md-5'>
              <div className='form-group row'>
                <label className='col-md-12 col-sm-12 col-xs-3' style={{ color: '#fc6a03' }}> Half Mistakes: {halfMistakes}</label>
              </div>
            </div>
            <div className='col-md-5'>
              <div className='form-group row'>
                <label className='col-md-12 col-sm-12 col-xs-3' style={{ color: '#c40404' }}> Full Mistakes: {fullMistakes}</label>
              </div>
            </div>
          </div>
          <div className='row'>
            <div className='col-md-5'>
              <div className='form-group row'>
                <label className='col-md-12 col-sm-12 col-xs-3'> Total Mistakes: {totalMistakes}</label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="App">
        <div className='container'>
          <div className='row'>
            <table>
              <tbody hidden={hideTable}>
                <tr>
                  <td className='col-md-6'>
                    {
                      result.map((data) => {
                        if (data.removed) {
                          return <TextRow data={data} className="original-differ" result={result} />
                        } else if (!data.removed && !data.added) {
                          return <TextRow data={data} className="original-matched" />
                        }
                      })
                    }
                  </td>
                  <td className='col-md-6'>
                    {
                      result.map((data) => {
                        if (data.added) {
                          return <LineBreak data={data.value} className='typed-differ' />
                        } else if (!data.removed && !data.added) {
                          return <LineBreak data={data.value} className='original-matched' />
                        } else if (data.removed) {
                          return <TypedTextRow data={data} result={result} />
                        }
                      })
                    }
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
      <MDBContainer>
        <MDBRow>
          {" "}
          <div style={{ height: "20px" }}>
            <MDBRow>
              <MDBCol>
                {" "}
                <div className="text-center" style={{ marginLeft: "45%" }}>
                  <MDBBtn
                    className="d-flex justify-content-center"
                    onClick={CheckClick}>
                    Compare
                  </MDBBtn>
                </div>
              </MDBCol>
              <MDBCol>
                <div className="text-center" style={{ marginLeft: "45%" }}>
                  <MDBBtn
                    className="d-flex justify-content-center"
                    onClick={ResetClick}>
                    Clear All
                  </MDBBtn>
                </div>
              </MDBCol>
            </MDBRow>
          </div>
        </MDBRow>
        <MDBRow style={{ marginTop: "30px" }}>
          <MDBCol size="lg">
            <MDBTextArea
              style={{ height: "400px" }}
              placeholder="Original Text"
              name="originalText"
              value={originalText}
              onChange={(e) => setoriginalText(e.target.value)}></MDBTextArea>
          </MDBCol>

          <MDBCol size="lg">
            {" "}
            <MDBTextArea
              style={{ height: "400px" }}
              placeholder="Typed Text"
              value={typedText}
              onChange={(e) => settypedText(e.target.value)}></MDBTextArea>
          </MDBCol>
        </MDBRow>
      </MDBContainer>
    </>
  );
}

function LineBreak({ data, className, showBreak }) {
  return <> {showBreak && <br></br>}<span className={classNames(className)} >{data}</span></>

}

function TextRow({ data, className, result }) {
  if (data.value.includes('\n')) {
    let newValue = data.value.split('\n')
    return newValue.map((item, index) => {
      if (index == 0) {
        return <LineBreak data={item} className={className} />
      } else {
        return <LineBreak showBreak data={item} className={className} />
      }
    })
  }
  else {
    if (data.removed) {
      let findCurrentIndex = result.findIndex(item => item.value === data.value)
      let nextIndex = result[findCurrentIndex + 1]
      if (nextIndex.added) {
        className = 'original-differ-char'
      }
      return <LineBreak data={data.value} className={className} />
    } else {
      return <LineBreak data={data.value} className={className} />
    }

  }
}

function TypedTextRow({ data, result }) {
  if (data.value.includes('\n')) {
    let newValue = data.value.split('\n')
    return newValue.map((item, index) => {
      if (index == 0) {
        return <span className='differ' style={{ backgroundColor: '#fc7e7e', color: 'white' }}>{item}</span>
      } else {
        return <span> <br></br> <span></span><span className='differ' style={{ backgroundColor: '#fc7e7e', color: 'white' }}>{item}</span></span>
      }
    })
  } else {
    let findCurrentIndex = result.findIndex(item => item.value === data.value)
    let nextIndex = result[findCurrentIndex + 1]
    if (!nextIndex.added) {
      let str = data.value.trim().split(' ')
      return str.map(item => {
        return <span className='matched' style={{ color: '#c40404', fontSize: '14px', fontWeight: 'bolder' }}># </span>
      })

    }
  }
}

export default Compare