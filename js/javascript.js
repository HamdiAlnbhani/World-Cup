function getStandings() {
  const token = "2bd0b7482a65441cb1b2033f5579d9f1"
  const baseUrl = "https://api.football-data.org/v4/competitions/2000"

  const url = `${baseUrl}/standings`
  axios.get(url, {
    headers: {
      "X-Auth-Token": token
    }
  })
    .then((response) => {
      const standings = response.data.standings
      document.getElementById("standings").innerHTML = ""
      for (standing of standings) {
        let tableContent = ""

        for (row of standing.table) {
          tableContent +=
            `
               
                 <!-- TEAM -->
                    <li class="list-group-item">
                      <div class="row">
                        <div class="col d-flex justify-content-center align-items-center" style="text-align: center;">
                          <span class="flag">
                            <img class="rounded-circle border border-2 " id="flag-team" 
                            src="${row.team.crest}">
                            
                          </span>

                          <h5 style="margin: auto 4px;">
                          <b>${row.team.tla}</b>
                          </h5>
                       </div>
                        <div class="col" style="text-align: center;">
                          ${row.won}
                       </div>
                        <div class="col" style="text-align: center;">
                          ${row.lost}
                       </div>
                        <div class="col" style="text-align: center;">
                         ${row.draw}
                       </div>
                        <div class="col" style="text-align: center;">
                          ${row.points}
                       </div>
                          
                      </div>

                    </li>
                    <!-- //TEAM//-->
               `
        }

        if (standing.name == null) {
          continue
        }

        const content =
          `

               <!-- STANTING COL -->
              <div class="col-sm-6 mb-4">
                <div class="card shadow border-none" >
                  <div class="card-header bg-primary" style="text-align:center" >
                    <b>${standing.group}</b>
                  </div>
                  <div class="row m-0 bg-secondary">
                       <div class="col-sm-4" style="text-align: center;">
                          team
                       </div>
                        <div class="col-sm-2" style="text-align: center;">
                          W
                       </div>
                        <div class="col-sm-2" style="text-align: center;">
                          L
                       </div>
                        <div class="col-sm-2" style="text-align: center;">
                          D
                       </div>
                        <div class="col-sm-2" style="text-align: center;">
                          Pts
                       </div>

                  </div>
                  <!-- TEAMS -->
                  <ul class="list-group list-group-flush">
                    ${tableContent}
                  </ul>
                  
                  <!-- //TEAMS //-->

                  
                </div>
              </div>
              <!-- //STANTING COL// -->
            
            
            
            `
        //console.log(content)
        document.getElementById("standings").innerHTML += content

      }

    })
}
function getMatches() {
  const token = "2bd0b7482a65441cb1b2033f5579d9f1"
  const baseUrl = "https://api.football-data.org/v4/competitions/2000"

  const url = `${baseUrl}/matches`
  axios.get(url, {
    headers: {
      "X-Auth-Token": token
    }
  })
    .then((response) => {

      const matches = response.data.matches

      document.getElementById("matches").innerHTML = ""
      for (match of matches) {

        const homeTeam = match.homeTeam
        const awayTeam = match.awayTeam

        const utcDate = match.utcDate
        const matchTime = new Date(utcDate)
        const dateString = matchTime.getUTCFullYear() + " / " + (matchTime.getUTCMonth() + 1) + " / " + matchTime.getUTCDate() + " " + matchTime.getUTCHours() + " : " + matchTime.getUTCMinutes()

        if (homeTeam.name == null) {
          continue
        }
        if (awayTeam.name == null) {
          continue
        }


        const content =
          `
            <!-- MATCHES COL -->
             <div class="col-sm-12">
              <div class="card shadow rounded-pill mt-5" style="overflow: hidden;">
                <div class="card-body p-0">
                  <div class="row" style="height: 120px;">
             
                        <!-- FIRST TEAM COL -->
                                 <div class="col-sm-3 bg-primary d-flex flex-column justify-content-center align-items-center" style="border-right: solid 3px #5b0d25;">
                                    <div>
                                        <span class="flag">
                                                <img class="rounded-circle " id="flag-team"
                                                src="${homeTeam.crest}" alt=""
                                                >
                                         </span>
                                            <h5 style="margin: auto 4px;">
                                                <b>
                                               ${homeTeam.tla}  
                                                </b>
                                            </h5>
                                    </div>
                                 </div> 
                                <!--// FIRST TEAM COL //-->
                    <!-- MACH INFO COL -->

                    <div class="col" style="text-align: center;">
                     <div class="row">
                        <div class="col" style="margin:auto 0px">
                        <h3>
                           ${match.score.fullTime.home ?? "-"}
                        </h3>
                        </div>
                           <div class="col" style="margin:auto 0px">
                                <h6>${match.group}</h6>
                                <h1>X</h1>
                                <h6>${dateString}</h6>
                        </div>
                           <div class="col" style="margin:auto 0px">
                        <h3>
                           ${match.score.fullTime.away ?? "-"}
                        </h3>
                        </div>
                     </div>
                  
                    </div>
                    <!-- //MACH INFO COL// -->

                    <!-- SECOND TEAM COL -->
                                <div class="col-sm-3 bg-primary d-flex flex-column justify-content-center align-items-center" style="border-left: solid 3px #5b0d25;">
                                    <div>
                                            <<span class="flag">
                                                <img class="rounded-circle " id="flag-team"
                                                src="${awayTeam.crest}" alt=""
                                                >
                                         </span>
                                                <h5 style="margin: auto 4px;">
                                                    <b>
                                                    ${awayTeam.tla}  
                                                    </b>
                                                </h5>
                                    </div>
                                 </div>
                                <!--// SECOND TEAM COL //-->

                  </div>
                </div>

              </div>

             </div>
            <!-- //MATCHES COL// -->
          
          
          
          `






        // console.log(content)

        document.getElementById("matches").innerHTML += content

      }

    })
}
getStandings()
getMatches()
