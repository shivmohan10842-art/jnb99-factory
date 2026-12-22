cd ~/handoff/jnb99_pipeline/ch1
rm -f /tmp/done2.txt; touch /tmp/done2.txt
for n in N3 N1 N2 N4 N5 N6 N7; do
  grep -qx $n /tmp/done2.txt && continue
  nice -n 5 python3 -I engine.py $n full > /tmp/r2_$n.log 2>&1 && python3 -I mix.py $n >> /tmp/r2_$n.log 2>&1 && echo $n >> /tmp/done2.txt
  echo "$n finished $(date +%H:%M)" >> /tmp/chain2.log
done
